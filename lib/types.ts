// Core type definitions for the application

export interface Section {
  id: string;
  title: string;
  content: string;
  summary?: string;
  pageNumbers: number[];
  startPage: number;
  endPage: number;
}

export interface ParsedDocument {
  fileName: string;
  totalPages: number;
  sections: Section[];
  fullText: string;
}

export interface SummarizeRequest {
  sections: Section[];
}

export interface SummarizeResponse {
  sections: Section[];
}

export interface AskRequest {
  question: string;
  sections: Section[];
}

export interface AskResponse {
  answer: string;
  citedSections: string[];
}

export interface PDFParseResult {
  text: string;
  numpages: number;
  info?: any;
  metadata?: any;
  version?: string;
}
