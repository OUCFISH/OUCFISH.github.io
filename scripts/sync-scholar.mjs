#!/usr/bin/env node
/**
 * Refresh citation counts and h-index from Google Scholar.
 *
 *   npm run sync:scholar
 *
 * Google Scholar has no public API. This script reads the public profile
 * page, so it can fail when Scholar rate-limits the request. It only updates
 * src/data/publications.json and src/data/metrics.json when values change.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SCHOLAR_ID = 'BZX7vXYAAAAJ';
const URL = `https://scholar.google.com/citations?user=${SCHOLAR_ID}&hl=en&cstart=0&pagesize=100`;

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, '..', 'src', 'data');
const publicationsFile = join(dataDir, 'publications.json');
const metricsFile = join(dataDir, 'metrics.json');

const strip = (html) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const key = (title) =>
  title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 80);

const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';

let html = '';
try {
  // curl honours the http(s)_proxy environment variables used on many campus
  // and office networks; Node's global fetch does not.
  html = execFileSync(
    'curl',
    ['-sS', '-L', '--max-time', '45', '-A', UA, '-H', 'Accept-Language: en-US,en;q=0.9', URL],
    { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
  );
} catch (error) {
  console.error('无法访问 Google Scholar：', error.message);
  console.error('稍后再试，或手动更新 src/data/metrics.json 与引用数。');
  process.exit(1);
}

if (!html || /unusual traffic|captcha/i.test(html)) {
  console.error('Google Scholar 要求验证码或返回空页面，稍后再试或手动更新引用数。');
  process.exit(1);
}

const stats = [...html.matchAll(/class="gsc_rsb_std">(\d+)</g)].map((match) => Number(match[1]));
if (stats.length < 6) {
  console.error('无法解析 Scholar 指标，页面结构可能已变化。');
  process.exit(1);
}
const [citations, , hIndex, , i10] = stats;

const rows = [...html.matchAll(/<tr class="gsc_a_tr">([\s\S]*?)<\/tr>/g)];
const scholarCites = new Map();

for (const [, row] of rows) {
  const titleMatch = row.match(/class="gsc_a_at"[^>]*>([\s\S]*?)<\/a>/);
  const citesMatch = row.match(/class="gsc_a_ac[^"]*"[^>]*>(\d*)<\/a>/);
  if (!titleMatch) continue;
  const title = strip(titleMatch[1]);
  scholarCites.set(key(title), citesMatch?.[1] ? Number(citesMatch[1]) : 0);
}

const publications = JSON.parse(await readFile(publicationsFile, 'utf8'));
let changed = 0;

for (const publication of publications) {
  const publicationKey = key(publication.title);
  let match;
  for (const [titleKey, count] of scholarCites) {
    if (
      titleKey.startsWith(publicationKey.slice(0, 60)) ||
      publicationKey.startsWith(titleKey.slice(0, 60))
    ) {
      match = count;
      break;
    }
  }
  if (match !== undefined && match !== publication.cites) {
    console.log(`${publication.year}  ${publication.cites} → ${match}  ${publication.title.slice(0, 70)}`);
    publication.cites = match;
    changed += 1;
  }
}

const metrics = JSON.parse(await readFile(metricsFile, 'utf8'));
if (
  metrics.citations !== citations ||
  metrics.hIndex !== hIndex ||
  metrics.i10 !== i10
) {
  console.log(`指标：${metrics.citations} → ${citations} 引用；h-index ${metrics.hIndex} → ${hIndex}`);
  metrics.citations = citations;
  metrics.hIndex = hIndex;
  metrics.i10 = i10;
  changed += 1;
}
metrics.updated = new Date().toISOString().slice(0, 7);

if (changed > 0) {
  await writeFile(publicationsFile, `${JSON.stringify(publications, null, 2)}\n`);
  await writeFile(metricsFile, `${JSON.stringify(metrics, null, 2)}\n`);
  console.log(`已更新 ${changed} 处。`);
} else {
  console.log('没有变化。');
}
