'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FileUpload from '@/components/FileUpload';
import LoadingSpinner from '@/components/LoadingSpinner';
import { mockDischargeDocument } from '@/lib/mockData';

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string>('');
  const [devMode, setDevMode] = useState(false);
  const router = useRouter();

  // Load dev mode state from localStorage
  useEffect(() => {
    const savedDevMode = localStorage.getItem('devMode') === 'true';
    setDevMode(savedDevMode);
  }, []);

  // Toggle dev mode
  const toggleDevMode = () => {
    const newDevMode = !devMode;
    setDevMode(newDevMode);
    localStorage.setItem('devMode', String(newDevMode));

    if (newDevMode) {
      // Load mock data and navigate to summary
      sessionStorage.setItem('parsedDocument', JSON.stringify(mockDischargeDocument));
      router.push('/summary');
    }
  };

  const handleFileSelect = async (file: File) => {
    setError(null);
    setIsProcessing(true);
    setProgress('Loading demo data...');

    // AI processing is not available in this demo — load sample data
    sessionStorage.setItem('parsedDocument', JSON.stringify(mockDischargeDocument));
    router.push('/summary');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Dev Mode Toggle Button */}
      <button
        onClick={toggleDevMode}
        className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-lg font-medium shadow-lg transition-all duration-200 flex items-center gap-2 ${
          devMode
            ? 'bg-warning text-white hover:bg-warning/90'
            : 'bg-white border-2 border-muted text-foreground hover:border-primary'
        }`}
        title={devMode ? 'Exit Demo Mode' : 'Load Demo Data'}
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
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
        {devMode ? 'Demo Mode Active' : 'Try Demo'}
      </button>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <svg
                className="w-10 h-10 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Medical Discharge Paper Summarizer
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Upload your hospital discharge papers and get easy-to-understand summaries
              organized by section. Ask questions about your care instructions anytime.
            </p>
          </div>

          {!isProcessing && (
            <FileUpload onFileSelect={handleFileSelect} isLoading={isProcessing} />
          )}

          {isProcessing && (
            <div className="card max-w-2xl mx-auto">
              <LoadingSpinner size="lg" text={progress} />
              <p className="text-center text-muted mt-6">
                This may take a minute or two depending on the document size...
              </p>
            </div>
          )}

          {error && (
            <div className="max-w-2xl mx-auto mt-6">
              <div className="bg-error/10 border border-error rounded-lg p-4 text-error">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold mb-1">Error Processing Document</h3>
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Upload</h3>
              <p className="text-sm text-muted">
                Upload your discharge papers in PDF format
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Summarize</h3>
              <p className="text-sm text-muted">
                AI creates easy-to-read summaries of each section
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Ask Questions</h3>
              <p className="text-sm text-muted">
                Get instant answers about your care instructions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
