'use client';

import { Section } from '@/lib/types';

interface SectionNavigationProps {
  sections: Section[];
  activeSection: string | null;
  onSectionClick: (sectionId: string) => void;
}

export default function SectionNavigation({
  sections,
  activeSection,
  onSectionClick,
}: SectionNavigationProps) {
  const getSectionIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes('medication')) {
      return '💊';
    } else if (lowerTitle.includes('follow') || lowerTitle.includes('appointment')) {
      return '📅';
    } else if (lowerTitle.includes('warning') || lowerTitle.includes('sign') || lowerTitle.includes('symptom')) {
      return '⚠️';
    } else if (lowerTitle.includes('diet') || lowerTitle.includes('nutrition')) {
      return '🍎';
    } else if (lowerTitle.includes('activity') || lowerTitle.includes('exercise')) {
      return '🏃';
    } else if (lowerTitle.includes('wound') || lowerTitle.includes('care')) {
      return '🩹';
    } else if (lowerTitle.includes('emergency') || lowerTitle.includes('contact')) {
      return '🚨';
    } else if (lowerTitle.includes('resource')) {
      return '📚';
    } else if (lowerTitle.includes('therapy') || lowerTitle.includes('rehabilitation')) {
      return '🏥';
    } else {
      return '📄';
    }
  };

  return (
    <nav className="w-full lg:w-64 bg-white border-r border-border h-full overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-border p-4 z-10">
        <h2 className="text-lg font-semibold text-foreground">Sections</h2>
        <p className="text-sm text-muted mt-1">
          {sections.length} section{sections.length !== 1 ? 's' : ''} detected
        </p>
      </div>

      <ul className="p-2 space-y-1">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => onSectionClick(section.id)}
              className={`
                w-full text-left p-3 rounded-lg transition-all duration-150
                flex items-start gap-3 group
                ${
                  activeSection === section.id
                    ? 'bg-primary text-white shadow-md'
                    : 'hover:bg-primary/5 text-foreground'
                }
              `}
              aria-current={activeSection === section.id ? 'true' : 'false'}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">
                {getSectionIcon(section.title)}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm mb-1 truncate">
                  {section.title}
                </div>
                <div
                  className={`text-xs ${
                    activeSection === section.id ? 'text-white/80' : 'text-muted'
                  }`}
                >
                  {section.pageNumbers.length === 1
                    ? `Page ${section.pageNumbers[0]}`
                    : `Pages ${section.startPage}-${section.endPage}`}
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
