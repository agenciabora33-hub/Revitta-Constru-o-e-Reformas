import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CANONICAL_PUBLIC_ROUTES,
  buildSitemapXml,
} from '../src/config/routes';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicSitemapPath = path.resolve(rootDir, 'public', 'sitemap.xml');
const distDir = path.resolve(rootDir, 'dist');
const distSitemapPath = path.resolve(distDir, 'sitemap.xml');

export function syncSitemapFiles(lastmodOverride?: string) {
  const xml = buildSitemapXml(lastmodOverride);
  const indexableCount = CANONICAL_PUBLIC_ROUTES.filter((r) => r.indexable).length;

  fs.mkdirSync(path.dirname(publicSitemapPath), { recursive: true });
  fs.writeFileSync(publicSitemapPath, xml, 'utf-8');

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(distSitemapPath, xml, 'utf-8');
  }

  console.log(
    `[Sitemap] ✓ Synchronized sitemap.xml with ${indexableCount} canonical routes from src/config/routes.ts`
  );
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectExecution) {
  syncSitemapFiles();
}
