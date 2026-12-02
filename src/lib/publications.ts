import data from '../data/publications.json';

export interface Publication {
  title: string;
  authors: string[];
  self: string;
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi: string;
  cites: number;
  featured?: boolean;
  type?: string;
}

export const publications: Publication[] = (data as Publication[])
  .slice()
  .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export function venueDetails(pub: Publication): string {
  const volume = pub.volume ?? '';
  const issue = pub.issue ? `(${pub.issue})` : '';
  const pages = pub.pages ? `: ${pub.pages}` : '';
  return `${volume}${issue}${pages}`;
}
