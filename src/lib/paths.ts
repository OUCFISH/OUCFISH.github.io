import type { Lang } from '../data/site';

/** Build a site path for a page in the given language. `path` always starts and ends with `/`. */
export function pathFor(lang: Lang, path: string): string {
  if (lang === 'zh') return path;
  return path === '/' ? '/en/' : `/en${path}`;
}

/** The same page in the other language. */
export function altPathFor(lang: Lang, path: string): string {
  return pathFor(lang === 'zh' ? 'en' : 'zh', path);
}
