'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SectionNavigation from '@/components/SectionNavigation';
import SummaryDisplay from '@/components/SummaryDisplay';
import ChatInterface from '@/components/ChatInterface';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ParsedDocument } from '@/lib/types';

export default function SummaryPage() {
  const [parsedDoc, setParsedDoc] = useState<ParsedDocument | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [isDevMode, setIsDevMode] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if in dev mode
    const devMode = localStorage.getItem('devMode') === 'true';
    setIsDevMode(devMode);

    // Load document from sessionStorage
    const storedDoc = sessionStorage.getItem('parsedDocument');

    if (!storedDoc) {
      // No document found, redirect to home
      router.push('/');
      return;
    }

    try {
      const doc: ParsedDocument = JSON.parse(storedDoc);
      setParsedDoc(doc);

      // Set first section as active by default
      if (doc.sections.length > 0) {
        setActiveSection(doc.sections[0].id);
      }
    } catch (error) {
      console.error('Error parsing stored document:', error);
      router.push('/');
    }
  }, [router]);

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);

    // Scroll to section
    const element = window.document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNewDocument = () => {
    sessionStorage.removeItem('parsedDocument');
    localStorage.setItem('devMode', 'false');
    router.push('/');
  };

  const handlePrint = () => {
    window.print();
  };

  if (!parsedDoc) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading document..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Dev Mode Banner */}
      {isDevMode && (
        <div className="bg-warning text-white py-2 px-4 text-center font-medium sticky top-0 z-30 shadow-md">
          <div className="flex items-center justify-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Demo Mode: Viewing sample discharge paper data</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`bg-white border-b border-border sticky z-20 shadow-sm ${isDevMode ? 'top-10' : 'top-0'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{parsedDoc.fileName}</h1>
              <p className="text-sm text-muted mt-1">
                {parsedDoc.totalPages} pages • {parsedDoc.sections.length} sections
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowChat(!showChat)}
                className="btn-secondary flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                {showChat ? 'Hide' : 'Show'} Q&A
              </button>

              <button
                onClick={handlePrint}
                className="px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
                Print
              </button>

              <button
                onClick={handleNewDocument}
                className="px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                New Document
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto">
        <div className="flex h-[calc(100vh-120px)]">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block">
            <SectionNavigation
              sections={parsedDoc.sections}
              activeSection={activeSection}
              onSectionClick={handleSectionClick}
            />
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              {parsedDoc.sections.map((section) => (
                <SummaryDisplay key={section.id} section={section} />
              ))}
            </div>
          </main>

          {/* Chat Sidebar */}
          {showChat && (
            <aside className="w-full lg:w-96 border-l border-border bg-white p-4 overflow-hidden">
              <ChatInterface sections={parsedDoc.sections} />
            </aside>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 shadow-lg">
        <select
          value={activeSection || ''}
          onChange={(e) => handleSectionClick(e.target.value)}
          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {parsedDoc.sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.title}
            </option>
          ))}
        </select>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          header,
          aside,
          button,
          .no-print {
            display: none !important;
          }

          main {
            height: auto !important;
            overflow: visible !important;
          }

          .card {
            page-break-inside: avoid;
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
