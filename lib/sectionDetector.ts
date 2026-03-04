import { Section } from './types';
import { cleanText } from './pdfParser';

// Common medical discharge paper section headers
const COMMON_SECTION_PATTERNS = [
  /^(?:discharge\s+)?(?:instructions?|summary)/i,
  /^medications?/i,
  /^follow[-\s]?up(?:\s+care)?/i,
  /^(?:warning\s+)?signs?\s+(?:and\s+)?symptoms?/i,
  /^diet(?:\s+and\s+nutrition)?/i,
  /^activity(?:\s+restrictions?)?/i,
  /^wound\s+care/i,
  /^emergency(?:\s+contact)?/i,
  /^diagnosis/i,
  /^procedures?/i,
  /^(?:risk\s+)?factors?/i,
  /^resources?/i,
  /^appointments?/i,
  /^contact\s+information/i,
  /^home\s+care/i,
  /^physical\s+therapy/i,
  /^occupational\s+therapy/i,
  /^speech\s+therapy/i,
  /^rehabilitation/i,
  /^equipment/i,
  /^insurance/i,
  /^(?:recovery|rehabilitation)\s+timeline/i,
  /^complications?/i,
  /^preventive\s+measures?/i,
];

/**
 * Detect sections in the parsed PDF text
 * Uses multiple strategies: TOC parsing, header detection, and pattern matching
 */
export function detectSections(text: string, totalPages: number): Section[] {
  const cleanedText = cleanText(text);

  // Try different detection strategies
  const sections =
    detectFromTableOfContents(cleanedText, totalPages) ||
    detectFromHeaders(cleanedText, totalPages) ||
    detectByPatterns(cleanedText, totalPages) ||
    createFallbackSections(cleanedText, totalPages);

  return sections;
}

/**
 * Strategy 1: Parse table of contents if present
 */
function detectFromTableOfContents(text: string, totalPages: number): Section[] | null {
  const lines = text.split('\n');
  const tocSections: Array<{ title: string; page: number }> = [];

  // Look for TOC patterns like "Section Name ... Page 5" or "Section Name 5"
  const tocPattern = /^(.+?)\.{2,}\s*(\d+)$|^(.+?)\s+(\d+)$/;

  let inTOC = false;
  for (let i = 0; i < Math.min(lines.length, 100); i++) {
    const line = lines[i].trim();

    // Detect TOC start
    if (/^(?:table\s+of\s+)?contents?$/i.test(line)) {
      inTOC = true;
      continue;
    }

    // Stop if we hit a clear section break
    if (inTOC && line.length > 100) {
      break;
    }

    if (inTOC) {
      const match = line.match(tocPattern);
      if (match) {
        const title = (match[1] || match[3]).trim();
        const page = parseInt(match[2] || match[4], 10);

        if (title && page && page <= totalPages) {
          tocSections.push({ title, page });
        }
      }
    }
  }

  // If we found a valid TOC with multiple entries, use it
  if (tocSections.length >= 2) {
    return buildSectionsFromTOC(tocSections, text, totalPages);
  }

  return null;
}

/**
 * Strategy 2: Detect sections by identifying headers (capitalized lines, short lines, etc.)
 */
function detectFromHeaders(text: string, totalPages: number): Section[] | null {
  const lines = text.split('\n');
  const potentialHeaders: Array<{ line: string; index: number; charPosition: number }> = [];

  let charPosition = 0;
  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Heuristics for headers:
    // - Short lines (< 100 chars)
    // - All caps or title case
    // - Not empty
    // - Matches common patterns
    if (
      trimmed.length > 0 &&
      trimmed.length < 100 &&
      (isAllCaps(trimmed) || isTitleCase(trimmed)) &&
      COMMON_SECTION_PATTERNS.some(pattern => pattern.test(trimmed))
    ) {
      potentialHeaders.push({
        line: trimmed,
        index,
        charPosition,
      });
    }

    charPosition += line.length + 1; // +1 for newline
  });

  if (potentialHeaders.length >= 2) {
    return buildSectionsFromHeaders(potentialHeaders, text, totalPages);
  }

  return null;
}

/**
 * Strategy 3: Use pattern matching to find common sections
 */
function detectByPatterns(text: string, totalPages: number): Section[] | null {
  const sections: Section[] = [];

  COMMON_SECTION_PATTERNS.forEach((pattern, index) => {
    const regex = new RegExp(`^.*(${pattern.source}).*$`, 'gim');
    const matches = [...text.matchAll(regex)];

    if (matches.length > 0) {
      // Use first match
      const match = matches[0];
      const title = match[1].trim();
      const startPos = match.index || 0;

      sections.push({
        id: `section-${index}`,
        title,
        content: '',
        pageNumbers: [1],
        startPage: 1,
        endPage: totalPages,
        startPosition: startPos,
      } as Section & { startPosition: number });
    }
  });

  if (sections.length >= 2) {
    // Sort by position and extract content
    const sortedSections = sections.sort(
      (a, b) =>
        ((a as any).startPosition || 0) - ((b as any).startPosition || 0)
    );

    return sortedSections.map((section, index) => {
      const start = (section as any).startPosition || 0;
      const end =
        index < sortedSections.length - 1
          ? ((sortedSections[index + 1] as any).startPosition || text.length)
          : text.length;

      const content = text.substring(start, end).trim();

      // Estimate page numbers (rough approximation)
      const pageSize = text.length / totalPages;
      const startPage = Math.max(1, Math.floor(start / pageSize) + 1);
      const endPage = Math.min(totalPages, Math.ceil(end / pageSize));

      return {
        id: section.id,
        title: section.title,
        content,
        pageNumbers: Array.from(
          { length: endPage - startPage + 1 },
          (_, i) => startPage + i
        ),
        startPage,
        endPage,
      };
    });
  }

  return null;
}

/**
 * Fallback: Create chunked sections if no structure detected
 */
function createFallbackSections(text: string, totalPages: number): Section[] {
  const CHUNK_SIZE = 2000; // tokens (roughly 8000 chars)
  const sections: Section[] = [];
  const words = text.split(/\s+/);

  let currentChunk: string[] = [];
  let chunkIndex = 0;

  for (let i = 0; i < words.length; i++) {
    currentChunk.push(words[i]);

    // Check if chunk is large enough
    if (currentChunk.join(' ').length >= CHUNK_SIZE * 4 || i === words.length - 1) {
      const content = currentChunk.join(' ');
      const position = text.indexOf(content);
      const pageSize = text.length / totalPages;
      const startPage = Math.max(1, Math.floor(position / pageSize) + 1);
      const endPage = Math.min(
        totalPages,
        Math.ceil((position + content.length) / pageSize)
      );

      sections.push({
        id: `section-${chunkIndex}`,
        title: `Section ${chunkIndex + 1}`,
        content,
        pageNumbers: Array.from(
          { length: endPage - startPage + 1 },
          (_, i) => startPage + i
        ),
        startPage,
        endPage,
      });

      currentChunk = [];
      chunkIndex++;
    }
  }

  return sections;
}

/**
 * Build sections from TOC entries
 */
function buildSectionsFromTOC(
  tocSections: Array<{ title: string; page: number }>,
  text: string,
  totalPages: number
): Section[] {
  return tocSections.map((toc, index) => {
    const startPage = toc.page;
    const endPage =
      index < tocSections.length - 1
        ? tocSections[index + 1].page - 1
        : totalPages;

    // Extract content for this section (rough approximation)
    const pageSize = text.length / totalPages;
    const startPos = (startPage - 1) * pageSize;
    const endPos = endPage * pageSize;
    const content = text.substring(startPos, endPos).trim();

    return {
      id: `section-${index}`,
      title: toc.title,
      content,
      pageNumbers: Array.from(
        { length: endPage - startPage + 1 },
        (_, i) => startPage + i
      ),
      startPage,
      endPage,
    };
  });
}

/**
 * Build sections from detected headers
 */
function buildSectionsFromHeaders(
  headers: Array<{ line: string; index: number; charPosition: number }>,
  text: string,
  totalPages: number
): Section[] {
  return headers.map((header, index) => {
    const start = header.charPosition;
    const end =
      index < headers.length - 1
        ? headers[index + 1].charPosition
        : text.length;

    const content = text.substring(start, end).trim();

    // Estimate page numbers
    const pageSize = text.length / totalPages;
    const startPage = Math.max(1, Math.floor(start / pageSize) + 1);
    const endPage = Math.min(totalPages, Math.ceil(end / pageSize));

    return {
      id: `section-${index}`,
      title: header.line,
      content,
      pageNumbers: Array.from(
        { length: endPage - startPage + 1 },
        (_, i) => startPage + i
      ),
      startPage,
      endPage,
    };
  });
}

/**
 * Helper: Check if text is all caps
 */
function isAllCaps(text: string): boolean {
  const letters = text.replace(/[^a-zA-Z]/g, '');
  return letters.length > 0 && letters === letters.toUpperCase();
}

/**
 * Helper: Check if text is title case
 */
function isTitleCase(text: string): boolean {
  const words = text.split(/\s+/);
  if (words.length === 0) return false;

  return words.every(word => {
    if (word.length === 0) return true;
    const firstLetter = word[0];
    return firstLetter === firstLetter.toUpperCase();
  });
}
