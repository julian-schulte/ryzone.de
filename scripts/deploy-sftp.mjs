import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import SftpClient from 'ssh2-sftp-client';

const DIST_DIR = path.resolve('dist');
const ENV_FILE = path.resolve('.env.deploy');
const DRY_RUN = process.argv.includes('--dry-run');

function loadLocalEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function collectFiles(dir, base = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, base));
    } else {
      results.push({
        localPath: full,
        relPath: path.relative(base, full).split(path.sep).join('/'),
      });
    }
  }
  return results;
}

async function resolveConfig() {
  loadLocalEnv(ENV_FILE);

  const cfg = {
    host: process.env.SFTP_HOST?.trim() || '',
    port: Number(process.env.SFTP_PORT || 22),
    username: process.env.SFTP_USER?.trim() || '',
    password: process.env.SFTP_PASSWORD || '',
    remoteDir: (process.env.SFTP_REMOTE_DIR || '/').trim(),
  };

  if (DRY_RUN) return cfg;

  if (!cfg.host || !cfg.username || !cfg.password) {
    const rl = readline.createInterface({ input, output });
    try {
      if (!cfg.host) cfg.host = (await rl.question('SFTP Host: ')).trim();
      if (!cfg.username) cfg.username = (await rl.question('SFTP Benutzer: ')).trim();
      if (!cfg.password) cfg.password = await rl.question('SFTP Passwort: ');
    } finally {
      rl.close();
    }
  }

  if (!cfg.host || !cfg.username || !cfg.password) {
    throw new Error('SFTP_HOST, SFTP_USER und SFTP_PASSWORD müssen gesetzt sein.');
  }

  return cfg;
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('Build-Ordner dist/ fehlt. Bitte zuerst "npm run build" ausführen.');
  }

  const files = collectFiles(DIST_DIR);
  const cfg = await resolveConfig();
  const remoteBase = cfg.remoteDir.replace(/\/+$/, '') || '';

  if (DRY_RUN) {
    console.log(`[DRY RUN] ${files.length} Dateien bereit für Upload nach "${cfg.remoteDir}":`);
    for (const f of files) {
      console.log(`  - ${f.relPath}`);
    }
    return;
  }

  const sftp = new SftpClient();
  try {
    console.log(`Verbinde per SFTP mit ${cfg.host}:${cfg.port} ...`);
    await sftp.connect({
      host: cfg.host,
      port: cfg.port,
      username: cfg.username,
      password: cfg.password,
      readyTimeout: 20000,
    });

    const homeDir = await sftp.cwd();
    const targetDir =
      !remoteBase || remoteBase === '.'
        ? homeDir
        : remoteBase.startsWith('/')
          ? remoteBase
          : path.posix.join(homeDir, remoteBase);

    if (targetDir && targetDir !== '/' && targetDir !== homeDir) {
      await sftp.mkdir(targetDir, true);
    }

    const ensuredDirs = new Set([targetDir]);
    for (const f of files) {
      const remotePath = path.posix.join(targetDir, f.relPath);
      const remoteParent = path.posix.dirname(remotePath);
      if (remoteParent && !ensuredDirs.has(remoteParent)) {
        await sftp.mkdir(remoteParent, true);
        ensuredDirs.add(remoteParent);
      }
      await sftp.fastPut(f.localPath, remotePath);
      console.log(`  ✓ ${f.relPath}`);
    }

    console.log(`Upload abgeschlossen: ${files.length} Dateien nach "${targetDir}" übertragen.`);
  } finally {
    await sftp.end().catch(() => {});
  }
}

main().catch((err) => {
  console.error('SFTP-Deploy fehlgeschlagen:', err.message);
  process.exit(1);
});
