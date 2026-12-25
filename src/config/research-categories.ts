import type { Category } from '../data/types';

// Stable public slugs. Database UUIDs and existing record relationships stay intact.
export const researchCategories: Category[] = [
  {
    id: 'international-arbitration',
    label: 'International Arbitration',
    description:
      'Commercial and investment disputes, and enforcing awards across both systems.',
  },
  {
    id: 'cross-border-insolvency',
    label: 'Cross-Border Insolvency',
    description:
      'Restructurings and insolvencies that bring Indian and US creditors together.',
  },
  {
    id: 'foreign-investment-and-regulation',
    label: 'Foreign Investment & Regulation',
    description:
      'Investment flows, securities and compliance between the two markets.',
  },
  {
    id: 'cross-border-transactions',
    label: 'Cross-Border Transactions',
    description:
      'M&A, joint ventures, financing and commercial deals spanning both countries.',
  },
];

export function identifyCategory<T extends Category>(
  category: T,
): T & { slug?: string; mappingPending: boolean } {
  const confirmed = ['institutions', 'communities', 'environment'].includes(
    category.id,
  )
    ? undefined
    : researchCategories.find(
        (c) => c.label === category.label || c.id === category.id,
      );
  return { ...category, slug: confirmed?.id, mappingPending: !confirmed };
}
export function categoryDisplay(category?: Category): string {
  if (!category) return 'Category review pending';
  return `${category.label}${identifyCategory(category).mappingPending ? ' (mapping pending)' : ''}`;
}
