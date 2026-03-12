'use server';
/**
 * @fileOverview A Genkit flow for generating smart notes with language support.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SmartNotesGeneratorInputSchema = z.object({
  text_content: z
    .string()
    .describe(
      'The content from which to generate short notes.'
    ),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the notes.'),
});
export type SmartNotesGeneratorInput = z.infer<
  typeof SmartNotesGeneratorInputSchema
>;

const SmartNotesGeneratorOutputSchema = z.object({
  notes: z
    .string()
    .describe('Concise short notes highlighting important points.'),
});
export type SmartNotesGeneratorOutput = z.infer<
  typeof SmartNotesGeneratorOutputSchema
>;

export async function smartNotesGenerator(
  input: SmartNotesGeneratorInput
): Promise<SmartNotesGeneratorOutput> {
  return smartNotesGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartNotesGeneratorPrompt',
  input: { schema: SmartNotesGeneratorInputSchema },
  output: { schema: SmartNotesGeneratorOutputSchema },
  prompt: `You are an AI assistant specialized in generating concise study notes. Summarize the text into short notes suitable for revision.

Language of Response: {{language}}

Text Content: {{{text_content}}}`,
});

const smartNotesGeneratorFlow = ai.defineFlow(
  {
    name: 'smartNotesGeneratorFlow',
    inputSchema: SmartNotesGeneratorInputSchema,
    outputSchema: SmartNotesGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
