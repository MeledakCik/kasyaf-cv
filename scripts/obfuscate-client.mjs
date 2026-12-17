import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import JavaScriptObfuscator from 'javascript-obfuscator';

const projectRoot = process.cwd();
const nextDirectory = path.join(projectRoot, '.next');
const appDirectory = path.join(nextDirectory, 'server', 'app');
const staticDirectory = path.join(nextDirectory, 'static');

async function findClientManifests(directory) {
  const files = [];

  async function visit(currentDirectory) {
    const entries = await readdir(currentDirectory, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentDirectory, entry.name);
      if (entry.isDirectory()) {
        await visit(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('_client-reference-manifest.js')) {
        files.push(fullPath);
      }
    }
  }

  await visit(directory);
  return files;
}

function parseClientManifest(source, filePath) {
  const assignment = source.match(/globalThis\.__RSC_MANIFEST\["[^"]+"\]\s*=\s*/);
  const lastSemicolon = source.lastIndexOf(';');

  if (!assignment || lastSemicolon < assignment.index + assignment[0].length) {
    throw new Error(`Format manifest client Next.js tidak dikenali: ${filePath}`);
  }

  try {
    return JSON.parse(source.slice(assignment.index + assignment[0].length, lastSemicolon));
  } catch (error) {
    throw new Error(`Manifest client Next.js tidak valid: ${filePath}`, { cause: error });
  }
}

function isProjectModule(moduleName) {
  return moduleName.startsWith('[project]/') && !moduleName.startsWith('[project]/node_modules/');
}

function resolveClientChunk(chunkUrl) {
  const prefix = '/_next/static/';
  if (!chunkUrl.startsWith(prefix) || !chunkUrl.endsWith('.js')) return null;

  const relativeAsset = chunkUrl.slice(prefix.length).split('/').join(path.sep);
  const fullPath = path.resolve(staticDirectory, relativeAsset);
  const relativePath = path.relative(staticDirectory, fullPath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error(`Path chunk berada di luar folder static Next.js: ${chunkUrl}`);
  }

  return fullPath;
}

async function main() {
  const appDirectoryInfo = await stat(appDirectory).catch(() => null);
  if (!appDirectoryInfo?.isDirectory()) {
    throw new Error('Folder .next/server/app tidak ditemukan. Jalankan next build sebelum obfuscation.');
  }

  const manifests = await findClientManifests(appDirectory);
  const modulesByChunk = new Map();

  for (const manifestPath of manifests) {
    const source = await readFile(manifestPath, 'utf8');
    const manifest = parseClientManifest(source, manifestPath);

    for (const [moduleName, moduleData] of Object.entries(manifest.clientModules ?? {})) {
      for (const chunkUrl of moduleData.chunks ?? []) {
        if (!modulesByChunk.has(chunkUrl)) modulesByChunk.set(chunkUrl, new Set());
        modulesByChunk.get(chunkUrl).add(moduleName);
      }
    }
  }

  const candidates = [...modulesByChunk.entries()].filter(([chunkUrl, modules]) =>
    resolveClientChunk(chunkUrl) && modules.size > 0 && [...modules].every(isProjectModule),
  );

  if (candidates.length === 0) {
    throw new Error('Tidak ada chunk frontend milik proyek yang aman untuk di-obfuscate.');
  }

  let originalBytes = 0;
  let outputBytes = 0;

  for (const [chunkUrl] of candidates) {
    const filePath = resolveClientChunk(chunkUrl);
    const source = await readFile(filePath, 'utf8');
    const result = JavaScriptObfuscator.obfuscate(source, {
      compact: true,
      controlFlowFlattening: false,
      deadCodeInjection: false,
      debugProtection: false,
      disableConsoleOutput: false,
      identifierNamesGenerator: 'mangled',
      numbersToExpressions: false,
      renameGlobals: false,
      renameProperties: false,
      selfDefending: false,
      simplify: true,
      stringArray: false,
      target: 'browser-no-eval',
      transformObjectKeys: false,
      unicodeEscapeSequence: false,
    });
    const obfuscated = result.getObfuscatedCode();

    await writeFile(filePath, obfuscated, 'utf8');
    originalBytes += Buffer.byteLength(source);
    outputBytes += Buffer.byteLength(obfuscated);
  }

  console.info(
    `[obfuscate] ${candidates.length} chunk frontend proyek di-obfuscate ` +
      `(${(originalBytes / 1024).toFixed(1)} KiB → ${(outputBytes / 1024).toFixed(1)} KiB).`,
  );
}

main().catch((error) => {
  console.error('[obfuscate] Gagal:', error.message);
  process.exitCode = 1;
});
