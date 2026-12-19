import { useMemo, useState } from 'react';
import { SEARCH_INDEX } from '@/data/content';
import type { SearchDocument, SearchGroupKey } from '@/data/types';

const GROUP_ORDER: SearchGroupKey[] = [
  'project',
  'skill',
  'achievement',
  'journey',
  'section',
];

function scoreDocument(doc: SearchDocument, terms: string[]): number {
  const titleLower = doc.title.toLowerCase();
  const excerptLower = doc.excerpt.toLowerCase();
  const keywordsLower = doc.keywords.join(' ').toLowerCase();

  let score = 0;
  for (const term of terms) {
    if (titleLower.includes(term)) {
      score += titleLower.startsWith(term) ? 10 : 6;
    } else if (excerptLower.includes(term)) {
      score += 3;
    } else if (keywordsLower.includes(term)) {
      score += 2;
    } else {
      return 0;
    }
  }
  return score;
}

export function useSearch(documents: SearchDocument[] = SEARCH_INDEX) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return documents.slice(0, 18);
    }

    const terms = trimmed.split(/\s+/).filter(Boolean);
    return documents
      .map((doc) => ({ doc, score: scoreDocument(doc, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.doc)
      .slice(0, 24);
  }, [documents, query]);

  const groupedResults = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: results.filter((item) => item.group === group),
    })).filter((bucket) => bucket.items.length > 0);
  }, [results]);

  return { query, setQuery, results, groupedResults };
}
