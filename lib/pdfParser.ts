import * as pdfParse from 'pdf-parse';
import { PDFParseResult } from './types';

// Handle both ESM and CommonJS imports
const pdf = (pdfParse as any).default || pdfParse;

/**
 * Parse a PDF buffer and extract text content
 * @param buffer - The PDF file buffer
 * @returns Parsed PDF data including text and page count
 */
export async function parsePDF(buffer: Buffer): Promise<PDFParseResult> {
  try {
    const data = await pdf(buffer);

    return {
      text: data.text,
      numpages: data.numpages,
      info: data.info,
      metadata: data.metadata,
      version: data.version,
    };
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF file. Please ensure it is a valid PDF.');
  }
}

/**
 * Extract text content page by page (if needed for more granular control)
 * Note: pdf-parse doesn't provide page-by-page extraction out of the box,
 * so we'll estimate pages based on form feed characters and content analysis
 */
export function extractPageNumbers(text: string): Map<number, string> {
  const pages = new Map<number, string>();

  // Try to split by form feed character (common page delimiter)
  const pageSplits = text.split('\f');

  if (pageSplits.length > 1) {
    pageSplits.forEach((pageText, index) => {
      if (pageText.trim()) {
        pages.set(index + 1, pageText);
      }
    });
  } else {
    // If no form feed, treat entire document as one page
    pages.set(1, text);
  }

  return pages;
}

/**
 * Clean and normalize extracted text
 */
export function cleanText(text: string): string {
  return text
    .replace(/\r\n/g, '\n') // Normalize line endings
    .replace(/\n{3,}/g, '\n\n') // Reduce multiple newlines
    .replace(/\t/g, ' ') // Replace tabs with spaces
    .replace(/[^\S\n]+/g, ' ') // Normalize spaces
    .trim();
}
