#!/usr/bin/env node
/**
 * Convert documents dropped in inbox/ into Markdown.
 *
 *   npm run import:docx
 *
 * Supports .docx (via pandoc) and .md (copied as-is). Old .doc files are
 * converted to .docx with LibreOffice first when it is available.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { extname, join, parse, resolve } from 'node:path';

const root = resolve(process.cwd());
const inbox = join(root, 'inbox');
const outDir = join(inbox, 'converted');

if (!existsSync(inbox)) {
  console.error('找不到 inbox/ 目录。');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const files = readdirSync(inbox).filter(
  (file) =>
    /\.(docx?|md|markdown)$/i.test(file) &&
    file.toLowerCase() !== 'readme.md' &&
    !file.startsWith('.') &&
    statSync(join(inbox, file)).isFile(),
);

if (files.length === 0) {
  console.log('inbox/ 里没有 .docx 或 .md 文件。把文档放进去再运行一次。');
  process.exit(0);
}

function hasCommand(command) {
  try {
    execFileSync('which', [command], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

for (const file of files) {
  const source = join(inbox, file);
  const name = parse(file).name;
  const ext = extname(file).toLowerCase();

  if (ext === '.md' || ext === '.markdown') {
    console.log(`Markdown 已就绪：${source}`);
    continue;
  }

  let docx = source;

  if (ext === '.doc') {
    if (!hasCommand('soffice') && !hasCommand('libreoffice')) {
      console.error(`跳过 ${file}：需要 LibreOffice 才能转换 .doc，请另存为 .docx。`);
      continue;
    }
    console.log(`转换 .doc → .docx：${file}`);
    execFileSync(
      'soffice',
      ['--headless', '--convert-to', 'docx', '--outdir', outDir, source],
      { stdio: 'inherit' },
    );
    docx = join(outDir, `${name}.docx`);
  }

  const mediaDir = join(outDir, `${name}.media`);
  const output = join(outDir, `${name}.md`);

  execFileSync(
    'pandoc',
    [docx, '-f', 'docx', '-t', 'gfm', '--wrap=none', `--extract-media=${mediaDir}`, '-o', output],
    { stdio: 'inherit' },
  );

  console.log(`已转换：${output}`);
  if (existsSync(mediaDir)) {
    console.log(`图片已提取到：${mediaDir}`);
  }
}

console.log('\n下一步：');
console.log('  1. 校对 inbox/converted/*.md');
console.log('  2. 把内容整理进 src/data/cv/（简介）或 src/data/（论文、研究、动态）');
console.log('  3. npm run build && git add -A && git commit -m "content: ..."');
