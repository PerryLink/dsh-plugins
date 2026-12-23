#!/usr/bin/env node
/**
 * Sync packages.json versions & release tags from sibling repo package.json files,
 * then propagate to family.json, taxonomy.v1.json, README.md, and docs/index.html.
 *
 * Usage:
 *   node scripts/sync-from-siblings.mjs           # apply updates
 *   node scripts/sync-from-siblings.mjs --dry-run # preview without writing
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncVersions } from './sync-versions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const projectRoot = path.resolve(root, '..');
const dryRun = process.argv.includes('--dry-run');

const pkgPath = path.join(root, 'packages.json');
const doc = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

let updated = 0;
let skipped = 0;

for (const entry of [...doc.packages, ...doc.suites]) {
  const siblingPkg = path.join(projectRoot, entry.dir, 'package.json');
  if (!fs.existsSync(siblingPkg)) {
    skipped++;
    continue;
  }
  const sibling = JSON.parse(fs.readFileSync(siblingPkg, 'utf8'));
  const nextVersion = sibling.version;
  if (!nextVersion || nextVersion === entry.version) continue;

  console.log(`update ${entry.name}: ${entry.version} -> ${nextVersion}`);
  entry.version = nextVersion;
  if (typeof entry.release === 'string') {
    entry.release = entry.release.replace(/\/v[^/]+$/, `/v${nextVersion}`);
  }
  updated++;
}

if (updated > 0) {
  const today = new Date().toISOString().slice(0, 10);
  doc.updated = today;
  if (!dryRun) {
    fs.writeFileSync(pkgPath, JSON.stringify(doc, null, 2) + '\n', 'utf8');
    console.log(`packages.json updated (${updated} entries, updated=${today}, skipped=${skipped}).`);
    syncVersions({ root, write: true });
  } else {
    console.log(`[dry-run] would update ${updated} entries in packages.json (skipped=${skipped}).`);
  }
} else {
  console.log(`packages.json already matches all available sibling package.json files (skipped=${skipped}).`);
}
