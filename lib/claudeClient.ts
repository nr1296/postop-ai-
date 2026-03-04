import Anthropic from '@anthropic-ai/sdk';
import { Section } from './types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = 'claude-3-5-sonnet-20241022';

/**
 * Summarize a single section of the discharge paper
 * @param sectionTitle - The title of the section
 * @param sectionText - The text content of the section
 * @returns Patient-friendly summary
 */
export async function summarizeSection(
  sectionTitle: string,
  sectionText: string
): Promise<string> {
  try {
    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a medical translator helping patients understand their discharge papers.

Section: ${sectionTitle}

Content:
${sectionText}

Please provide a clear, patient-friendly summary of this section. Focus on:
- Key actions the patient needs to take
- Medications and dosages (if applicable)
- Warning signs to watch for
- Follow-up care instructions
- Any important dates or appointments

Use simple language that a non-medical person can understand. Be concise but complete.`,
        },
      ],
    });

    const textContent = message.content.find(block => block.type === 'text');
    return textContent && 'text' in textContent ? textContent.text : '';
  } catch (error) {
    console.error('Error summarizing section:', error);
    throw new Error('Failed to summarize section. Please try again.');
  }
}

/**
 * Answer a question about the discharge papers using relevant sections
 * @param question - The user's question
 * @param relevantSections - Sections that may contain the answer
 * @returns Answer with section citations
 */
export async function answerQuestion(
  question: string,
  relevantSections: Section[]
): Promise<{ answer: string; citedSections: string[] }> {
  try {
    // Build context from relevant sections
    const context = relevantSections
      .map(
        (section, index) =>
          `[Section ${index + 1}: ${section.title}]\n${section.content}\n`
      )
      .join('\n---\n\n');

    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `You are a helpful medical assistant answering questions about discharge papers.

Context from discharge papers:
${context}

Patient's question: ${question}

Please provide a clear, accurate answer based on the information in the discharge papers. If the information is not in the provided sections, say so clearly. Always cite which section(s) you're referencing in your answer.

Format your response naturally, mentioning the section titles when you reference them (e.g., "According to the Medications section...").`,
        },
      ],
    });

    const textContent = message.content.find(block => block.type === 'text');
    const answer = textContent && 'text' in textContent ? textContent.text : '';

    // Extract which sections were cited (simple heuristic: check if section title appears in answer)
    const citedSections = relevantSections
      .filter(section =>
        answer.toLowerCase().includes(section.title.toLowerCase())
      )
      .map(section => section.id);

    return {
      answer,
      citedSections,
    };
  } catch (error) {
    console.error('Error answering question:', error);
    throw new Error('Failed to answer question. Please try again.');
  }
}

/**
 * Batch summarize multiple sections with rate limiting
 * @param sections - Array of sections to summarize
 * @returns Sections with summaries added
 */
export async function batchSummarizeSections(
  sections: Section[]
): Promise<Section[]> {
  const summarizedSections: Section[] = [];

  // Process sections sequentially to avoid rate limits
  // In production, you might want to implement proper rate limiting and batching
  for (const section of sections) {
    try {
      const summary = await summarizeSection(section.title, section.content);
      summarizedSections.push({
        ...section,
        summary,
      });

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`Error summarizing section ${section.id}:`, error);
      // Continue with next section even if one fails
      summarizedSections.push({
        ...section,
        summary: 'Summary unavailable due to an error.',
      });
    }
  }

  return summarizedSections;
}
