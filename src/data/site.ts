export type Lang = 'zh' | 'en';

export const site = {
  url: 'https://oucfish.github.io',
  scholarId: 'BZX7vXYAAAAJ',
  email: 'ouc951003@gmail.com',
  photo: '/images/avatar.svg',
  name: { zh: '陈浩', en: 'Hao Chen' },
  role: { zh: '中级生物信息分析工程师', en: 'Intermediate Bioinformatics Engineer' },
  affiliation: {
    zh: '上海微谱检测有限公司',
    en: 'Shanghai Weipu Testing Co., Ltd.',
  },
  affiliationShort: { zh: '上海微谱检测', en: 'Shanghai Weipu Testing' },
  location: { zh: '中国 · 上海', en: 'Shanghai, China' },
  tagline: {
    zh: '生物信息分析工程师，具有水产动物营养与代谢研究背景，关注生命科学数据的分析与解读。',
    en: 'Bioinformatics engineer with a research background in aquatic animal nutrition and metabolism, interested in analysing and interpreting life science data.',
  },
  interests: {
    zh: [
      '生物信息学分析',
      '水产动物营养与代谢',
      '氨基酸与蛋白质代谢',
      '免疫与抗氧化',
      '热应激与抗逆性',
    ],
    en: [
      'Bioinformatics analysis',
      'Aquatic animal nutrition & metabolism',
      'Amino acid & protein metabolism',
      'Immunity & antioxidant capacity',
      'Heat stress & resilience',
    ],
  },
  links: [
    {
      label: 'Google Scholar',
      url: 'https://scholar.google.com/citations?user=BZX7vXYAAAAJ',
      handle: '',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/OUCFISH',
      handle: '@OUCFISH',
    },
    {
      label: 'ResearchGate',
      url: 'https://www.researchgate.net/profile/Hao-Chen-441',
      handle: '',
    },
    {
      label: 'X',
      url: 'https://x.com/chenhao1296324',
      handle: '@chenhao1296324',
    },
  ],
} as const;
