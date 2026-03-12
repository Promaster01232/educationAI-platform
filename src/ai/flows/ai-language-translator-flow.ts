'use server';
/**
 * @fileOverview AI Language Translator for students.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LanguageTranslatorInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  from: z.string().describe('The source language.'),
  to: z.string().describe('The target language.'),
});
export type LanguageTranslatorInput = z.infer<typeof LanguageTranslatorInputSchema>;

const LanguageTranslatorOutputSchema = z.object({
  translation: z.string().describe('The translated text.'),
});
export type LanguageTranslatorOutput = z.infer<typeof LanguageTranslatorOutputSchema>;

export async function translateLanguage(input: LanguageTranslatorInput): Promise<LanguageTranslatorOutput> {
  return aiLanguageTranslatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'languageTranslatorPrompt',
  input: { schema: LanguageTranslatorInputSchema },
  output: { schema: LanguageTranslatorOutputSchema },
  prompt: `You are an expert academic translator.
Translate the following text from {{from}} to {{to}}.
Ensure the translation is accurate and maintains the original educational context.

Text: {{{text}}}`,
});

const aiLanguageTranslatorFlow = ai.defineFlow(
  {
    name: 'aiLanguageTranslatorFlow',
    inputSchema: LanguageTranslatorInputSchema,
    outputSchema: LanguageTranslatorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
