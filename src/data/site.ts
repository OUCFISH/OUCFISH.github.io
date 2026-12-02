export type Lang = 'zh' | 'en';

export const site = {
  url: 'https://oucfish.github.io',
  scholarId: 'BZX7vXYAAAAJ',
  email: '',
  photo: '/images/avatar.svg',
  name: { zh: '陈浩', en: 'Hao Chen' },
  role: { zh: '博士研究生', en: 'Ph.D. Candidate' },
  affiliation: {
    zh: '中国海洋大学 水产学院',
    en: 'College of Fisheries, Ocean University of China',
  },
  affiliationShort: { zh: '中国海洋大学', en: 'Ocean University of China' },
  location: { zh: '中国 · 青岛', en: 'Qingdao, China' },
  tagline: {
    zh: '研究水产动物的营养需求与代谢调控，关注饲料如何塑造生长、免疫与抗逆能力。',
    en: 'Studying nutrient requirements and metabolic regulation in aquatic animals, with a focus on how diets shape growth, immunity, and stress resilience.',
  },
  interests: {
    zh: [
      '水产动物营养与饲料',
      '鲍鱼营养与代谢',
      '氨基酸与蛋白质代谢',
      '免疫与抗氧化',
      '热应激与抗逆性',
    ],
    en: [
      'Aquatic animal nutrition',
      'Abalone nutrition & metabolism',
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
