# Medical Discharge Paper Summarizer

An AI-powered web application that helps patients understand their hospital discharge papers by providing easy-to-read summaries and interactive Q&A functionality.

## Features

- **PDF Upload**: Drag-and-drop interface for uploading discharge papers (up to 50MB)
- **Intelligent Section Detection**: Automatically identifies and organizes content by sections (medications, follow-up care, warnings, etc.)
- **AI-Powered Summaries**: Uses Claude 3.5 Sonnet to generate patient-friendly summaries for each section
- **Interactive Q&A**: Ask questions about your discharge papers and get instant, accurate answers with section citations
- **Medical-Professional Theme**: Clean, accessible design with high contrast and large readable fonts
- **Print-Friendly**: Export summaries for easy reference
- **Mobile Responsive**: Works seamlessly on all devices

## Tech Stack

- **Framework**: Next.js 14 (App Router) + React + TypeScript
- **Styling**: Tailwind CSS with custom medical theme
- **PDF Parsing**: pdf-parse library
- **AI**: Anthropic Claude API (claude-3-5-sonnet-20241022)
- **State Management**: React hooks with sessionStorage

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key ([Get one here](https://console.anthropic.com/settings/keys))

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Edit .env.local and add your Anthropic API key
# Replace 'your-api-key-here' with your actual API key
ANTHROPIC_API_KEY=your-api-key-here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Upload**: Navigate to the home page and upload your discharge papers (PDF format)
2. **Wait for Processing**: The app will parse the PDF and generate summaries (takes 1-2 minutes)
3. **View Summaries**: Browse organized summaries by section with easy navigation
4. **Ask Questions**: Click "Show Q&A" to ask questions about your care instructions
5. **Print**: Use the print button to save or print your summaries

## Project Structure

```
postop-ai/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── parse-pdf/       # PDF parsing endpoint
│   │   ├── summarize/       # Section summarization
│   │   └── ask/             # Q&A endpoint
│   ├── summary/             # Summary viewer page
│   ├── page.tsx             # Landing/upload page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── FileUpload.tsx       # Drag-drop PDF upload
│   ├── SectionNavigation.tsx # Sidebar navigation
│   ├── SummaryDisplay.tsx   # Section summary cards
│   ├── ChatInterface.tsx    # Q&A chat interface
│   └── LoadingSpinner.tsx   # Loading states
├── lib/                     # Core logic
│   ├── pdfParser.ts         # PDF text extraction
│   ├── sectionDetector.ts   # Section detection
│   ├── claudeClient.ts      # Anthropic API wrapper
│   └── types.ts             # TypeScript definitions
└── utils/                   # Utility functions
    ├── chunkText.ts         # Text chunking
    └── searchSections.ts    # Section search for Q&A
```

## How It Works

1. **PDF Parsing**: Extracts text from uploaded PDF while preserving page numbers
2. **Section Detection**: Uses multiple strategies to identify sections:
   - Table of contents parsing
   - Header detection (formatting, capitalization)
   - Pattern matching for common medical sections
   - Fallback chunking for unstructured documents
3. **Summarization**: Each section is sent to Claude API with a specialized prompt to generate patient-friendly summaries
4. **Q&A System (RAG)**:
   - User questions are matched against sections using keyword search
   - Top 3 relevant sections are sent to Claude with the question
   - Claude answers using only the provided context and cites sources

## Configuration

### Environment Variables

- `ANTHROPIC_API_KEY`: Your Anthropic API key (required)

### Customization

- **Theme Colors**: Edit `app/globals.css` to customize the color palette
- **Section Patterns**: Add medical section patterns in `lib/sectionDetector.ts`
- **Model Selection**: Change the Claude model in `lib/claudeClient.ts` (default: claude-3-5-sonnet-20241022)

## Testing

Test with an example discharge PDF to verify:
- Automatic section detection works
- Patient-friendly summaries are generated
- Q&A answers with section citations

## Limitations

- Single-session only (no database persistence)
- Maximum PDF size: 50MB
- Rate limited by Anthropic API (500ms delay between section summarizations)
- Best for English-language discharge papers

## Future Enhancements

- Multi-language support
- Document comparison (compare discharge papers from multiple visits)
- Medication interaction checking
- Calendar integration for follow-up appointments
- HIPAA-compliant storage option
- Export to various formats (Word, JSON)

## License

MIT

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Anthropic Claude](https://www.anthropic.com/)
- PDF parsing by [pdf-parse](https://www.npmjs.com/package/pdf-parse)
