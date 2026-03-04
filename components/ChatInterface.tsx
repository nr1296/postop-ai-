'use client';

import { useState, useRef, useEffect } from 'react';
import { Section } from '@/lib/types';
import LoadingSpinner from './LoadingSpinner';
import { searchSections } from '@/utils/searchSections';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citedSections?: string[];
}

interface ChatInterfaceProps {
  sections: Section[];
}

export default function ChatInterface({ sections }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate a short delay for UX
    await new Promise((resolve) => setTimeout(resolve, 400));

    const relevantSections = searchSections(userMessage.content, sections);

    let answer: string;
    let citedSections: string[] = [];

    if (relevantSections.length > 0) {
      citedSections = relevantSections.map((s) => s.id);
      answer =
        'AI Q&A is coming soon. Based on your question, the sections below from your discharge papers may have the answer.';
    } else {
      answer =
        'AI Q&A is coming soon. Please review all sections in your discharge papers for more information.';
    }

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: answer,
        citedSections,
      },
    ]);
    setIsLoading(false);
  };

  const getSectionTitle = (sectionId: string): string => {
    const section = sections.find((s) => s.id === sectionId);
    return section?.title || 'Unknown Section';
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md border border-border">
      <div className="bg-primary text-white p-4 rounded-t-xl">
        <h2 className="text-xl font-semibold">Ask Questions</h2>
        <p className="text-sm text-white/80 mt-1">
          Ask me anything about your discharge papers
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[400px] max-h-[600px]">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-primary"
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
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No messages yet
            </h3>
            <p className="text-muted text-sm max-w-md">
              Start by asking a question about your discharge papers. For example:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted text-left">
              <li>• What medications should I take?</li>
              <li>• When is my follow-up appointment?</li>
              <li>• What are warning signs I should watch for?</li>
              <li>• What activities should I avoid?</li>
            </ul>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-foreground'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>

              {message.citedSections && message.citedSections.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-300">
                  <p className="text-xs font-semibold mb-2 text-muted">
                    Referenced sections:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {message.citedSections.map((sectionId) => (
                      <span
                        key={sectionId}
                        className="text-xs bg-white text-foreground px-2 py-1 rounded border border-border"
                      >
                        {getSectionTitle(sectionId)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-4">
              <LoadingSpinner size="sm" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your discharge papers..."
            className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isLoading}
            aria-label="Question input"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send question"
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
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
