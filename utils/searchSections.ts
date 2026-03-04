import { Section } from '@/lib/types';

/**
 * Search sections for relevance to a query using keyword matching
 * @param query - User's question or search query
 * @param sections - All available sections
 * @param topK - Number of top results to return
 * @returns Most relevant sections
 */
export function searchSections(
  query: string,
  sections: Section[],
  topK: number = 3
): Section[] {
  // Normalize query
  const normalizedQuery = query.toLowerCase().trim();
  const queryWords = normalizedQuery.split(/\s+/).filter(word => word.length > 2);

  // Score each section
  const scoredSections = sections.map(section => {
    const score = calculateRelevanceScore(queryWords, section);
    return { section, score };
  });

  // Sort by score (descending) and return top K
  return scoredSections
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter(item => item.score > 0)
    .map(item => item.section);
}

/**
 * Calculate relevance score for a section based on query words
 */
function calculateRelevanceScore(queryWords: string[], section: Section): number {
  let score = 0;

  const titleLower = section.title.toLowerCase();
  const contentLower = section.content.toLowerCase();
  const summaryLower = section.summary?.toLowerCase() || '';

  queryWords.forEach(word => {
    // Title matches are worth more
    if (titleLower.includes(word)) {
      score += 10;
    }

    // Summary matches are worth medium
    if (summaryLower.includes(word)) {
      score += 5;
    }

    // Content matches are worth less but still counted
    const contentMatches = (contentLower.match(new RegExp(word, 'g')) || []).length;
    score += Math.min(contentMatches, 5); // Cap at 5 to avoid over-weighting
  });

  // Bonus for matching multiple query words
  const matchedWords = queryWords.filter(
    word =>
      titleLower.includes(word) ||
      contentLower.includes(word) ||
      summaryLower.includes(word)
  );

  if (matchedWords.length > 1) {
    score += matchedWords.length * 2;
  }

  return score;
}

/**
 * Highlight query terms in text (for UI display)
 * @param text - Text to highlight
 * @param query - Query terms to highlight
 * @returns Text with <mark> tags around matches
 */
export function highlightMatches(text: string, query: string): string {
  const queryWords = query
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 2);

  let highlightedText = text;

  queryWords.forEach(word => {
    const regex = new RegExp(`(${escapeRegex(word)})`, 'gi');
    highlightedText = highlightedText.replace(regex, '<mark>$1</mark>');
  });

  return highlightedText;
}

/**
 * Escape special regex characters
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
