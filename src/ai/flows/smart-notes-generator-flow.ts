'use server';
/**
 * @fileOverview A Genkit flow for generating smart notes from text content.
 *
 * - smartNotesGenerator - A function that generates concise short notes from provided text.
 * - SmartNotesGeneratorInput - The input type for the smartNotesGenerator function.
 * - SmartNotesGeneratorOutput - The return type for the smartNotesGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SmartNotesGeneratorInputSchema = z.object({
  text_content: z
    .string()
    .describe(
      'The chapter content or text from which to generate short notes.'
    ),
});
export type SmartNotesGeneratorInput = z.infer<
  typeof SmartNotesGeneratorInputSchema
>;

const SmartNotesGeneratorOutputSchema = z.object({
  notes: z
    .string()
    .describe('Concise short notes highlighting important points for revision.'),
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
  prompt: `You are an AI assistant specialized in generating concise study notes from provided text content.
Your task is to read the given text, identify the most important points, and summarize them into short, easy-to-understand notes suitable for quick revision.
Ensure the notes are comprehensive yet brief, covering all key concepts and facts.

Text Content: {{{text_content}}}

Generate the concise short notes highlighting important points in a structured format (e.g., bullet points or numbered list).`,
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
