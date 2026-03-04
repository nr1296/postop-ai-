'use client';

import { Section } from '@/lib/types';
import { useState } from 'react';

interface SummaryDisplayProps {
  section: Section;
}

export default function SummaryDisplay({ section }: SummaryDisplayProps) {
  const [showFullContent, setShowFullContent] = useState(false);

  return (
    <div className="card space-y-4" id={`section-${section.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {section.title}
          </h2>
          <p className="text-sm text-muted">
            {section.pageNumbers.length === 1
              ? `Page ${section.pageNumbers[0]}`
              : `Pages ${section.startPage}-${section.endPage}`}
          </p>
        </div>
      </div>

      {section.summary && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-primary rounded-full" />
            <h3 className="text-lg font-semibold text-foreground">Summary</h3>
          </div>
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {section.summary}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={() => setShowFullContent(!showFullContent)}
          className="flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
        >
          <svg
            className={`w-5 h-5 transition-transform ${showFullContent ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          {showFullContent ? 'Hide' : 'Show'} Full Content
        </button>

        {showFullContent && (
          <div className="bg-gray-50 rounded-lg p-4 border border-border max-h-96 overflow-y-auto">
            <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">
              {section.content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
