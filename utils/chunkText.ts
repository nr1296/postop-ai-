/**
 * Split text into chunks of approximately maxTokens size
 * @param text - Text to chunk
 * @param maxTokens - Maximum tokens per chunk (rough approximation: 1 token ≈ 4 chars)
 * @param overlap - Number of tokens to overlap between chunks
 * @returns Array of text chunks
 */
export function chunkText(
  text: string,
  maxTokens: number = 2000,
  overlap: number = 200
): string[] {
  const maxChars = maxTokens * 4;
  const overlapChars = overlap * 4;

  if (text.length <= maxChars) {
    return [text];
  }

  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start + maxChars;

    // If not the last chunk, try to break at a paragraph or sentence boundary
    if (end < text.length) {
      // Look for paragraph break
      const paragraphBreak = text.lastIndexOf('\n\n', end);
      if (paragraphBreak > start && paragraphBreak > end - 500) {
        end = paragraphBreak;
      } else {
        // Look for sentence break
        const sentenceBreak = text.lastIndexOf('. ', end);
        if (sentenceBreak > start && sentenceBreak > end - 200) {
          end = sentenceBreak + 1;
        }
      }
    }

    chunks.push(text.substring(start, end).trim());

    // Move start position, accounting for overlap
    start = end - overlapChars;

    // Ensure we make progress
    if (start <= chunks[chunks.length - 1].length && end >= text.length) {
      break;
    }
  }

  return chunks;
}

/**
 * Estimate token count for text (rough approximation)
 * @param text - Text to estimate
 * @returns Estimated token count
 */
export function estimateTokens(text: string): number {
  // Rough approximation: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}
