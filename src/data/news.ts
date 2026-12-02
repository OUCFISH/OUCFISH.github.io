import type { Lang } from './site';

export interface NewsItem {
  date: string;
  text: Record<Lang, string>;
  href?: string;
}

export const news: NewsItem[] = [
  {
    date: '2026-12',
    text: {
      zh: '个人网站上线，之后会在这里更新论文、报告与动态。',
      en: 'This website is now online. Papers, talks, and updates will be posted here.',
    },
  },
  {
    date: '2025-12',
    text: {
      zh: '加入上海微谱检测有限公司，担任中级生物信息分析工程师。',
      en: 'Joined Shanghai Weipu Testing Co., Ltd. as an Intermediate Bioinformatics Engineer.',
    },
  },
  {
    date: '2025-01',
    text: {
      zh: '论文《Fasting time after feeding affects the evaluation of metabolic response in abalone》发表于 Aquaculture。',
      en: 'Our paper on fasting time and metabolic response in abalone was published in Aquaculture.',
    },
    href: 'https://doi.org/10.1016/j.aquaculture.2024.741473',
  },
  {
    date: '2024-04',
    text: {
      zh: '论文《A mixture of herbs improves growth, immunity and heat stress resistance in abalone》发表于 Aquaculture Reports。',
      en: 'Our paper on a herbal mixture improving immunity and heat stress resistance in abalone was published in Aquaculture Reports.',
    },
    href: 'https://doi.org/10.1016/j.aqrep.2024.101931',
  },
  {
    date: '2023-01',
    text: {
      zh: '论文《Effects of dietary methionine on growth, protein metabolism and heat stress resistance of abalone》发表于 Aquaculture。',
      en: 'Our paper on dietary methionine, protein metabolism, and heat stress resistance in abalone was published in Aquaculture.',
    },
    href: 'https://doi.org/10.1016/j.aquaculture.2022.738978',
  },
];
