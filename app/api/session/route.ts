// app/api/session/route.ts - FINAL v5 FIX LOOP LOCALHOST + __Host- PROD ONLY + LOGGER
import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { verifyChallengeSolution } from '@/lib/pow-challenge';
import { validateOrigin } from '@/lib/origin-guard';
import { signSessionWithDevice } from '@/lib/auth';
import { getClientIp } from '@/lib/client-ip';
import { readJsonBody } from '@/lib/read-json-body';

const SESSION_MAX_AGE = parseInt(process.env.SESSION_MAX_AGE || '3600');
const MAX_SESSION_BODY_BYTES = 8 * 1024;

// Session IDs must come from a CSPRNG (Math.random is predictable).
function randomHex(length: number): string {
  return randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);
}

function applySylvorHeaders(res: NextResponse): NextResponse {
  res.headers.set(
    'Accept-CH',
    'Sec-CH-UA, Sec-CH-UA-Mobile, Sec-CH-UA-Platform, Sec-CH-UA-Arch, Viewport-Width, Width, DPR'
  );
  res.headers.set('Critical-CH', 'Sec-CH-UA, Sec-CH-UA-Mobile');
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.delete('x-powered-by');
  return res;
}

function logSecurityEvent(type: string, req: NextRequest, extra: Record<string, unknown> = {}) {
  console.warn(`[SECURITY] ${type} | ip=${getClientIp(req)} |`, JSON.stringify(extra));
}

export async function POST(request: NextRequest) {
  // 1. Validasi CSRF / Origin Guard
  const originError = validateOrigin(request);
  if (originError) {
    logSecurityEvent('ORIGIN_FAIL', request, { origin: request.headers.get('origin') });
    return applySylvorHeaders(originError as NextResponse);
  }

  // 2. Cek Konfigurasi Server
  if (!process.env.COOKIE_SECRET || (process.env.NODE_ENV === 'production' && process.env.COOKIE_SECRET.length < 32)) {
    const res = NextResponse.json({ error: 'Server misconfigured' }, { status: 500 });
    return applySylvorHeaders(res);
  }

  const bodyResult = await readJsonBody(request, MAX_SESSION_BODY_BYTES);
  if (!bodyResult.ok) {
    const res = NextResponse.json(
      { error: bodyResult.status === 413 ? 'Payload too large' : 'Invalid request body' },
      { status: bodyResult.status },
    );
    return applySylvorHeaders(res);
  }

  if (!bodyResult.value || typeof bodyResult.value !== 'object' || Array.isArray(bodyResult.value)) {
    const res = NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    return applySylvorHeaders(res);
  }

  const body = bodyResult.value as Record<string, unknown>;
  const { dpr, challenge, nonce } = body;
  if (
    typeof challenge !== 'string' || challenge.length > 2048 ||
    typeof nonce !== 'string' || !/^\d{1,128}$/.test(nonce) ||
    (dpr !== undefined && (typeof dpr !== 'number' || !Number.isFinite(dpr)))
  ) {
    const res = NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    return applySylvorHeaders(res);
  }

  // 3. Verifikasi Proof-of-Work Challenge
  const powValid = verifyChallengeSolution(challenge, nonce, request);
  if (!powValid) {
    logSecurityEvent('POW_FAIL', request, { challenge: challenge?.substring(0, 30) + '...' });
    const res = NextResponse.json({ error: 'Challenge verification failed' }, { status: 403 });
    return applySylvorHeaders(res);
  }

  const ua = request.headers.get('user-agent') || '';
  
  // Baca cookie yang ada untuk mendukung backward compatibility/migrasi
  const incomingDeviceId = request.cookies.get('__Host-device_id')?.value || request.cookies.get('device_id')?.value;
  const existingDeviceId = incomingDeviceId && /^[a-f0-9]{64}$/i.test(incomingDeviceId)
    ? incomingDeviceId
    : undefined;
  const deviceId = existingDeviceId || randomBytes(32).toString('hex');
  const rawSessionId = randomHex(32);
  const signedSessionId = await signSessionWithDevice(rawSessionId, deviceId, ua);

  const res = NextResponse.json({ ok: true });
  const isProd = process.env.NODE_ENV === 'production';

  const publicOpts = {
    path: '/',
    sameSite: 'strict' as const,
    secure: isProd,
    httpOnly: false,
    maxAge: SESSION_MAX_AGE,
  };

  // Set Cookie Publik & Bersihkan Legacy Token
  const safeDpr = Math.min(Math.max(Number(dpr) || 1, 0.5), 4);
  res.cookies.set('dpr', String(safeDpr), publicOpts);
  res.cookies.delete('surt');
  res.cookies.delete('did');
  res.cookies.delete('ckstoken');

  // === DUAL-MODE COOKIE HANDLING (PROD VS DEV) ===
  if (isProd) {
    // PRODUCTION (HTTPS / Vercel): Mencegah Subdomain Hijacking dengan Prefix __Host-
    res.cookies.delete('device_id');
    res.cookies.delete('session_id');
    
    res.cookies.set('__Host-device_id', deviceId, { 
      path: '/', 
      sameSite: 'strict', 
      secure: true, 
      httpOnly: true, 
      maxAge: 30 * 86400 
    });
    
    res.cookies.set('__Host-session_id', signedSessionId, { 
      path: '/', 
      sameSite: 'strict', 
      secure: true, 
      httpOnly: true, 
      maxAge: SESSION_MAX_AGE 
    });

    console.info('[SESSION] Session established');
  } else {
    // DEV (HTTP Localhost): Tanpa __Host- agar browser tidak menolak cookie saat Secure=false
    res.cookies.delete('__Host-device_id');
    res.cookies.delete('__Host-session_id');
    
    res.cookies.set('device_id', deviceId, { 
      path: '/', 
      sameSite: 'strict', 
      secure: false, 
      httpOnly: true, 
      maxAge: 30 * 86400 
    });
    
    res.cookies.set('session_id', signedSessionId, { 
      path: '/', 
      sameSite: 'strict', 
      secure: false, 
      httpOnly: true, 
      maxAge: SESSION_MAX_AGE 
    });

    console.info('[SESSION] Session established');
  }

  return applySylvorHeaders(res);
}
