'use server';
/**
 * @fileOverview AI Writing Assistant with language support.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WritingAssistantInputSchema = z.object({
  tool: z.enum(['essay', 'summary', 'grammar', 'paragraph', 'story']).describe('The writing tool to use.'),
  content: z.string().describe('The prompt or text to process.'),
  tone: z.string().optional().default('academic').describe('The desired tone of the writing.'),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the content.'),
});
export type WritingAssistantInput = z.infer<typeof WritingAssistantInputSchema>;

const WritingAssistantOutputSchema = z.object({
  result: z.string().describe('The generated or corrected text content.'),
});
export type WritingAssistantOutput = z.infer<typeof WritingAssistantOutputSchema>;

export async function writingAssistant(input: WritingAssistantInput): Promise<WritingAssistantOutput> {
  return aiWritingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'writingAssistantPrompt',
  input: { schema: WritingAssistantInputSchema },
  output: { schema: WritingAssistantOutputSchema },
  prompt: `You are a professional AI Writing Assistant. 

Language of Response: {{language}}
Tool: {{tool}}
Tone: {{tone}}
Content: {{{content}}}

If the tool is 'grammar', correct the grammar and spelling. improve the flow.
If the tool is 'essay' or 'story', generate a creative piece.
If the tool is 'summary', provide a concise summary.`,
});

const aiWritingAssistantFlow = ai.defineFlow(
  {
    name: 'aiWritingAssistantFlow',
    inputSchema: WritingAssistantInputSchema,
    outputSchema: WritingAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
