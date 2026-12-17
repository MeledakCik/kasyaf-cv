// proxy.ts - FIXED v9.5 (Root Matcher & Auto Session Issuance)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  verifySessionWithDevice,
  signSessionWithDevice,
  signInternalToken,
  hmacIdentifier
} from '@/lib/auth';
import { validateOrigin } from '@/lib/origin-guard';
import { getClientIp, capMap } from '@/lib/client-ip';

const VERIFY_PATH = process.env.VERIFY_PATH || '/v2/shield-verify';
const API_PATH = process.env.API_PATH || '/api/';
const SESSION_MAX_AGE = parseInt(process.env.SESSION_MAX_AGE || '3600');
const SESSION_ROTATE_AFTER_MS = 15 * 60 * 1000;

const CANONICAL_ORIGIN = 'https://kasyaf.id';
const REDIRECT_HOSTS = new Set(['www.kasyaf.id', 'kasyaf-cv.my.id', 'www.kasyaf-cv.my.id']);
/** Public by design (IndexNow verifies ownership by fetching /<key>.txt). */
const INDEXNOW_KEY = '75ae779739948d619c3be029cbe1db0a';

// Keep this list exact so a future endpoint such as /api/session/admin cannot
// accidentally inherit the public route's bypass.
const PUBLIC_API_PATHS = new Set([
  '/api/health',
  '/api/public',
  '/api/challenge',
  '/api/session',
  '/api/log',
]);

const RATE_LIMIT_CONFIG: Record<string, { window: number; max: number }> = {
  '/api/chat-ai': { window: 60_000, max: 20 },
  '/api/log': { window: 60_000, max: 15 },
  '/api/challenge': { window: 60_000, max: 120 },
  '/api/session': { window: 60_000, max: 60 },
  '/api/': { window: 60_000, max: 80 },
};

function getRateLimitConfig(pathname: string) {
  for (const [prefix, config] of Object.entries(RATE_LIMIT_CONFIG)) {
    if (pathname.startsWith(prefix)) return config;
  }
  // Other API routes share a conservative default.
  return { window: 60_000, max: 80 };
}

interface RateEntry { count: number; lastReset: number; lastSeen: number; }
const rateLimitMap = new Map<string, RateEntry>();
let lastCleanup = Date.now();


// HONEYPOT: path yang cuma dicari hacker/bot eksploit (.env, .git, WordPress,
// phpMyAdmin, panel admin palsu, file backup...). Situs ini Next.js murni dan
// tidak punya halaman-halaman ini, jadi pengunjung asli tidak akan pernah kena.
// Dijawab paling awal (tanpa crypto/HMAC) supaya tetap murah saat dibanjiri.
const HONEYPOT = /^\/(?:\.env|\.git|\.svn|\.hg|\.aws|\.ssh|\.docker|\.vscode|\.idea|\.ds_store|\.htaccess|\.htpasswd|wp-|wordpress|xmlrpc|phpmyadmin|pma|adminer|admin|administrator|dashboard-admin|cpanel|webmail|cgi-bin|vendor\/|actuator|server-status|server-info|owa\/|boaform|hnap1|telescope|_ignition|solr\/|jenkins|console\/|config\.(?:json|ya?ml|php)|backup|dump\.sql|database\.sql|secret|private|api\/(?:admin|internal|v1\/users|debug))|\.(?:php\d?|asp|aspx|jsp|cgi|sql|map|bak|old|swp|ini|log|zip|tar|gz|rar)$/i;

function logSecurityEvent(type: string, req: NextRequest, extra: { pathname?: string } = {}) {
  const ip = getClientIp(req);
  console.warn(`[SECURITY] ${type} | ip=${ip} | path=${extra.pathname || req.nextUrl.pathname}`);
}


interface RateResult { ok: boolean; limit: number; remaining: number; resetSec: number; windowSec: number }

function getRateLimitConfigAndCheck(compositeId: string, pathname: string): RateResult {
  const now = Date.now();
  const config = getRateLimitConfig(pathname);
  capMap(rateLimitMap, 10000);
  let entry = rateLimitMap.get(compositeId);
  let ok = true;
  if (!entry || now - entry.lastReset > config.window) {
    entry = { count: 1, lastReset: now, lastSeen: now };
    rateLimitMap.set(compositeId, entry);
  } else if (now - entry.lastSeen < 10 && entry.count > 5) {
    ok = false; // burst: >5 requests within 10 ms
  } else {
    entry.count += 1;
    entry.lastSeen = now;
    ok = entry.count <= config.max;
  }
  return {
    ok,
    limit: config.max,
    remaining: Math.max(0, config.max - entry.count),
    resetSec: Math.max(1, Math.ceil((entry.lastReset + config.window - now) / 1000)),
    windowSec: Math.round(config.window / 1000),
  };
}

/** IETF RateLimit header fields (draft-ietf-httpapi-ratelimit-headers) + legacy X-RateLimit-*. */
function setRateLimitHeaders(res: NextResponse, rl: RateResult) {
  res.headers.set('RateLimit-Policy', `${rl.limit};w=${rl.windowSec}`);
  res.headers.set('RateLimit', `limit=${rl.limit}, remaining=${rl.remaining}, reset=${rl.resetSec}`);
  res.headers.set('X-RateLimit-Limit', String(rl.limit));
  res.headers.set('X-RateLimit-Remaining', String(rl.remaining));
  res.headers.set('X-RateLimit-Reset', String(rl.resetSec));
}

function generateNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let binary = '';
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64urlDecodeToJson(b64url: string): { iat?: number } | null {
  try {
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(b64);
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
  } catch {
    return null;
  }
}

function buildCsp(nonce: string): string {
  const isDev = process.env.NODE_ENV !== 'production';
  const scriptSrc = isDev
    ? `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval' 'unsafe-inline'`
    : `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`;
  const devConnect = isDev ? ' ws://localhost:* wss://localhost:* http://localhost:*' : '';
  return [
    `base-uri 'self'`, `default-src 'self'`, scriptSrc,
    `style-src 'self' 'unsafe-inline'`,
    `font-src 'self' data:`,
    `img-src 'self' data: blob:`,
    // The browser only posts telemetry to this service. Groq is called server-side.
    `connect-src 'self' https://www.kasyaf-ai-agent.my.id${devConnect}`,
    `media-src 'self' blob:`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, `worker-src 'self' blob:`,
    `manifest-src 'self'`,
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ].join('; ');
}

const INTERNAL_HEADERS = ['x-internal-auth', 'x-session-id', 'x-nonce', 'content-security-policy'];

/**
 * Copy of the incoming request headers that is safe to forward:
 * - strips any client-supplied internal headers (only the proxy may set them)
 * - adds the CSP on the *request* too: Next.js reads the nonce from the request
 *   CSP header and stamps it on its own <script> tags. Without this, framework
 *   scripts carry no nonce and 'strict-dynamic' blocks them.
 */
function buildRequestHeaders(request: NextRequest, nonce: string): Headers {
  const headers = new Headers(request.headers);
  for (const h of INTERNAL_HEADERS) headers.delete(h);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', buildCsp(nonce));
  return headers;
}

function setSecurityHeaders(res: NextResponse, nonce: string, pathname: string = '') {
  res.headers.delete('x-powered-by');
  const isImage = pathname.startsWith('/_next/image') || pathname.match(/\.(png|jpg|webp|svg|woff2?)$/);
  res.headers.set('Content-Security-Policy', buildCsp(nonce));
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('Cross-Origin-Embedder-Policy', isImage ? 'unsafe-none' : 'credentialless');
  res.headers.set('Cross-Origin-Resource-Policy', isImage ? 'cross-origin' : 'same-site');
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  if (process.env.NODE_ENV === 'production') {
    res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
  }
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (pathname.startsWith('/api/')) {
    res.headers.set('Cache-Control', 'no-store');
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // SEO: one canonical host. www and the old domain serve the same pages, which
  // splits ranking signals; a permanent redirect consolidates them on kasyaf.id.
  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  if (process.env.NODE_ENV === 'production' && REDIRECT_HOSTS.has(host)) {
    return NextResponse.redirect(new URL(`${pathname}${request.nextUrl.search}`, CANONICAL_ORIGIN), 308);
  }

  // BYPASS SEO (crawlers, IndexNow key verification, llms.txt for AI search)
  if (
    pathname === '/sitemap.xml' || pathname === '/robots.txt' || pathname === '/favicon.ico' ||
    pathname === '/llms.txt' || pathname === `/${INDEXNOW_KEY}.txt`
  ) {
    return NextResponse.next();
  }

  if (HONEYPOT.test(pathname)) {
    console.warn(`[SECURITY] HONEYPOT | ip=${getClientIp(request)} | ${request.method} ${pathname} | ua=${request.headers.get('user-agent') || '-'}`);
    return new NextResponse('Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const nonce = generateNonce();
  const ua = request.headers.get('user-agent') || '';
  const ip = getClientIp(request);
  const isApi = pathname.startsWith('/api/');
  const isPublicApi = PUBLIC_API_PATHS.has(pathname);
  const isProd = process.env.NODE_ENV === 'production';
  const SECRET_KEY = process.env.COOKIE_SECRET;

  const originErrorResponse = validateOrigin(request);
  if (originErrorResponse) {
    logSecurityEvent('ORIGIN_CSRF_BLOCKED', request, { pathname });
    setSecurityHeaders(originErrorResponse, nonce, pathname);
    return originErrorResponse;
  }

  // Keep public CV pages available if deployment secrets are missing. Only
  // secret-backed API routes fail closed; reading the portfolio needs no login.
  if (!SECRET_KEY || (isProd && SECRET_KEY.length < 32)) {
    if (isApi && !isPublicApi) {
      console.error('[SECURITY] COOKIE_SECRET missing or shorter than 32 chars');
      const res = NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
      setSecurityHeaders(res, nonce, pathname);
      return res;
    }

    const headers = buildRequestHeaders(request, nonce);
    const res = NextResponse.next({ request: { headers } });
    setSecurityHeaders(res, nonce, pathname);
    return res;
  }

  if (Date.now() - lastCleanup > 60_000) {
    for (const [k, v] of rateLimitMap) {
      if (Date.now() - v.lastSeen > 5 * 60_000) rateLimitMap.delete(k);
    }
    lastCleanup = Date.now();
  }

  // Rate-limit API traffic by IP and route. Do not make public HTML depend on
  // cookies, a browser User-Agent, or a per-instance page counter.
  let rl: RateResult | undefined;
  if (isApi) {
    const rlBucket = pathname.split('/').slice(0, 3).join('/');
    const compositeId = await hmacIdentifier(SECRET_KEY, `${ip}:${rlBucket}`);
    rl = getRateLimitConfigAndCheck(compositeId, pathname);
    if (!rl.ok) {
      logSecurityEvent('RATE_LIMIT_EXCEEDED', request, { pathname });
      const res = NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
      setSecurityHeaders(res, nonce, pathname);
      setRateLimitHeaders(res, rl);
      res.headers.set('Retry-After', String(rl.resetSec));
      return res;
    }
  }

  if (isPublicApi) {
    const reqHeaders = buildRequestHeaders(request, nonce);
    const res = NextResponse.next({ request: { headers: reqHeaders } });
    setSecurityHeaders(res, nonce, pathname);
    if (rl) setRateLimitHeaders(res, rl);
    return res;
  }

  const isStaticAsset = pathname.startsWith('/_next') || pathname.startsWith('/images') || pathname === '/favicon.ico' || pathname.match(/\.(png|jpg|jpeg|gif|webp|svg|ico|css|js|woff2?)$/i);
  if (pathname.startsWith(VERIFY_PATH) || isStaticAsset) {
    const reqHeaders = buildRequestHeaders(request, nonce);
    const res = NextResponse.next({ request: { headers: reqHeaders } });
    setSecurityHeaders(res, nonce, pathname);
    return res;
  }

  // Pengecekan Endpoint API
  if (pathname.startsWith(API_PATH)) {
    const sessionId = request.cookies.get('__Host-session_id')?.value || request.cookies.get('session_id')?.value;
    const deviceId = request.cookies.get('__Host-device_id')?.value || request.cookies.get('device_id')?.value;
    const verifiedSid = await verifySessionWithDevice(sessionId, deviceId, ua);

    // FIX 2: kembalikan JSON jika Unauthorized
    if (!verifiedSid) {
      const res = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      setSecurityHeaders(res, nonce, pathname);
    if (rl) setRateLimitHeaders(res, rl);
      return res;
    }
    const headers = buildRequestHeaders(request, nonce);
    headers.set('x-session-id', verifiedSid);
    headers.set('x-internal-auth', await signInternalToken(verifiedSid, pathname));
    const res = NextResponse.next({ request: { headers } });
    setSecurityHeaders(res, nonce, pathname);
      if (rl) setRateLimitHeaders(res, rl);
    return res;
  }

  // Pengecekan Halaman Biasa (Landing Page)
  const deviceId = request.cookies.get('__Host-device_id')?.value || request.cookies.get('device_id')?.value;
  const sessionId = request.cookies.get('__Host-session_id')?.value || request.cookies.get('session_id')?.value;
  const rawSessionId = await verifySessionWithDevice(sessionId, deviceId, ua);

  const requestHeaders = buildRequestHeaders(request, nonce);

  // FIX 3: Auto-issue session jika belum ada, daripada langsung menendang visitor ke VERIFY_PATH
  let response: NextResponse;
  if (!rawSessionId) {
    const newRawSid = crypto.randomUUID().replace(/-/g, '');
    const newDeviceId = deviceId || crypto.randomUUID().replace(/-/g, '');
    const newSignedSession = await signSessionWithDevice(newRawSid, newDeviceId, ua);

    response = NextResponse.next({ request: { headers: requestHeaders } });

    const cookieOptions = {
      path: '/',
      sameSite: 'strict' as const,
      httpOnly: true,
      maxAge: SESSION_MAX_AGE,
      secure: isProd,
    };

    if (isProd) {
      response.cookies.set('__Host-session_id', newSignedSession, cookieOptions);
      response.cookies.set('__Host-device_id', newDeviceId, cookieOptions);
    } else {
      response.cookies.set('session_id', newSignedSession, cookieOptions);
      response.cookies.set('device_id', newDeviceId, cookieOptions);
    }
  } else {
    let issuedAt = 0;
    if (sessionId) {
      const payload = base64urlDecodeToJson(sessionId.split('.')[0]);
      if (payload?.iat) issuedAt = payload.iat;
    }

    response = NextResponse.next({ request: { headers: requestHeaders } });

    if (Date.now() - issuedAt > SESSION_ROTATE_AFTER_MS) {
      const newRaw = crypto.randomUUID().replace(/-/g, '');
      const newSigned = await signSessionWithDevice(newRaw, deviceId || '', ua);
      if (isProd) {
        response.cookies.set('__Host-session_id', newSigned, { path: '/', sameSite: 'strict', secure: true, httpOnly: true, maxAge: SESSION_MAX_AGE });
        response.cookies.delete('session_id');
      } else {
        response.cookies.set('session_id', newSigned, { path: '/', sameSite: 'strict', secure: false, httpOnly: true, maxAge: SESSION_MAX_AGE });
      }
    }
  }

  setSecurityHeaders(response, nonce, pathname);
  return response;
}

// FIX 4: Perluas matcher agar menangkap Halaman Utama & API
export const config = {
  matcher: [
    '/',
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
