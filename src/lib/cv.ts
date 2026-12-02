import matter from 'gray-matter';
import { marked } from 'marked';
import zhRaw from '../data/cv/zh.md?raw';
import enRaw from '../data/cv/en.md?raw';
import type { Lang } from '../data/site';

const sources: Record<Lang, string> = { zh: zhRaw, en: enRaw };

export interface CvEntry {
  title: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface Cv {
  html: string;
  education: CvEntry[];
  positions: CvEntry[];
  awards: CvEntry[];
  service: CvEntry[];
}

export function getCv(lang: Lang): Cv {
  const { data, content } = matter(sources[lang]);
  return {
    html: marked.parse(content, { async: false }) as string,
    education: (data.education ?? []) as CvEntry[],
    positions: (data.positions ?? []) as CvEntry[],
    awards: (data.awards ?? []) as CvEntry[],
    service: (data.service ?? []) as CvEntry[],
  };
}
