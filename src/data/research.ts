import type { Lang } from './site';

export interface ResearchItem {
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  tags: Record<Lang, string[]>;
  dois?: string[];
}

export const research: ResearchItem[] = [
  {
    title: {
      zh: '鲍鱼的氨基酸营养与代谢调控',
      en: 'Amino acid nutrition and metabolic regulation in abalone',
    },
    summary: {
      zh: '以鲍鱼（Haliotis discus hannai）为模型，研究日粮氨基酸水平如何影响生长性能、蛋白质代谢与热应激耐受性；同时关注投喂后的采样时间对代谢指标评价的影响。',
      en: 'Using abalone (Haliotis discus hannai) as a model, my research has examined how dietary amino acid levels shape growth performance, protein metabolism, and heat stress tolerance, and how sampling time after feeding affects the evaluation of metabolic indicators.',
    },
    tags: {
      zh: ['蛋氨酸', '蛋白质代谢', '热应激', '投喂策略'],
      en: ['Methionine', 'Protein metabolism', 'Heat stress', 'Feeding strategy'],
    },
    dois: ['10.1016/j.aquaculture.2022.738978', '10.1016/j.aquaculture.2024.741473'],
  },
  {
    title: {
      zh: '饲料添加剂与免疫抗逆',
      en: 'Feed additives, immunity, and stress resistance',
    },
    summary: {
      zh: '评价中草药混合物、抗菌肽等功能性添加剂对水产动物生长、抗氧化能力、免疫应答及肠道菌群的影响，探索提升抗逆性的营养策略。',
      en: 'Evaluating functional additives such as herbal mixtures and antimicrobial peptides for their effects on growth, antioxidant capacity, immune responses, and intestinal microbiota, with the aim of improving stress resistance through nutrition.',
    },
    tags: {
      zh: ['中草药', '抗菌肽', '抗氧化', '肠道菌群'],
      en: ['Herbal mixture', 'Antimicrobial peptides', 'Antioxidant capacity', 'Gut microbiota'],
    },
    dois: ['10.1016/j.aqrep.2024.101931', '10.1111/anu.13031'],
  },
  {
    title: {
      zh: '新型蛋白源与饲料原料评价',
      en: 'Alternative protein sources and feed ingredients',
    },
    summary: {
      zh: '研究南极磷虾粉等新型蛋白源替代鱼粉的可行性，综合评估其对生长性能、肌肉品质与饲料利用的影响。',
      en: 'Assessing alternative protein sources such as Antarctic krill meal as replacements for fishmeal, with a focus on growth performance, muscle quality, and feed utilization.',
    },
    tags: {
      zh: ['南极磷虾粉', '鱼粉替代', '肌肉品质', '虹鳟'],
      en: ['Antarctic krill meal', 'Fishmeal replacement', 'Muscle quality', 'Rainbow trout'],
    },
    dois: ['10.1016/j.aquaculture.2019.05.013'],
  },
];
