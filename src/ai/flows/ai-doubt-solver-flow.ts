'use server';
/**
 * @fileOverview An AI agent that solves academic doubts from text or image input.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoubtSolverInputSchema = z.object({
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of a question, as a data URI that must include a MIME type and use Base64 encoding."
    ),
  questionText: z
    .string()
    .optional()
    .describe(
      'An optional text input for the question.'
    ),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the response.'),
});
export type DoubtSolverInput = z.infer<typeof DoubtSolverInputSchema>;

const DoubtSolverOutputSchema = z.object({
  solution: z
    .string()
    .describe('A step-by-step solution to the provided question.'),
  explanation: z
    .string()
    .describe('A detailed explanation of the concepts involved in the solution.'),
});
export type DoubtSolverOutput = z.infer<typeof DoubtSolverOutputSchema>;

export async function aiDoubtSolver(input: DoubtSolverInput): Promise<DoubtSolverOutput> {
  return aiDoubtSolverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDoubtSolverPrompt',
  input: {schema: DoubtSolverInputSchema},
  output: {schema: DoubtSolverOutputSchema},
  prompt: `You are an expert academic assistant. Provide a detailed, step-by-step solution for the question, followed by a clear explanation.

Language of Response: {{language}}

Question:
{{#if photoDataUri}}
Photo of Question: {{media url=photoDataUri}}
{{/if}}

{{#if questionText}}
Text of Question: {{{questionText}}}
{{/if}}`,
});

const aiDoubtSolverFlow = ai.defineFlow(
  {
    name: 'aiDoubtSolverFlow',
    inputSchema: DoubtSolverInputSchema,
    outputSchema: DoubtSolverOutputSchema,
  },
  async input => {
    if (!input.photoDataUri && !input.questionText) {
      throw new Error('Either photoDataUri or questionText must be provided.');
    }

    const {output} = await prompt(input);
    return output!;
  }
);
