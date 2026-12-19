import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Locate `Resources` or `resources` case-insensitively so builds work on Windows and Linux
const entries = fs.readdirSync(rootDir, { withFileTypes: true });
const resourcesDirEntry = entries.find(
  (entry) => entry.isDirectory() && entry.name.toLowerCase() === 'resources'
);

if (!resourcesDirEntry) {
  console.error('[sync-resources] Could not find a Resources/ folder in project root.');
  process.exit(1);
}

const sourceDir = path.join(rootDir, resourcesDirEntry.name);
const targetDir = path.join(rootDir, 'public', 'resources');

fs.mkdirSync(targetDir, { recursive: true });

const files = fs.readdirSync(sourceDir);
const apkFiles = files.filter((file) => file.toLowerCase().endsWith('.apk'));

if (apkFiles.length === 0) {
  console.warn(`[sync-resources] Warning: No .apk file found in ${resourcesDirEntry.name}/`);
}

for (const file of apkFiles) {
  const srcPath = path.join(sourceDir, file);
  const destPath = path.join(targetDir, file);
  const srcStat = fs.statSync(srcPath);
  const shouldCopy =
    !fs.existsSync(destPath) ||
    fs.statSync(destPath).size !== srcStat.size ||
    fs.statSync(destPath).mtimeMs < srcStat.mtimeMs;

  if (shouldCopy) {
    fs.copyFileSync(srcPath, destPath);
    const sizeMB = (srcStat.size / (1024 * 1024)).toFixed(1);
    console.log(`[sync-resources] Copied ${file} (${sizeMB} MB) -> public/resources/${file}`);
  } else {
    console.log(`[sync-resources] Up to date: public/resources/${file}`);
  }
}
