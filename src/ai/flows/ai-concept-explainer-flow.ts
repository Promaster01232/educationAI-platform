'use server';
/**
 * @fileOverview An AI concept explainer agent with language support.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConceptExplainerInputSchema = z.object({
  topic: z.string().describe('The topic or concept to explain.'),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the explanation.'),
});
export type ConceptExplainerInput = z.infer<typeof ConceptExplainerInputSchema>;

const ConceptExplainerOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A simplified, detailed explanation of the topic.'
    ),
});
export type ConceptExplainerOutput = z.infer<typeof ConceptExplainerOutputSchema>;

export async function explainConcept(input: ConceptExplainerInput): Promise<ConceptExplainerOutput> {
  return aiConceptExplainerFlow(input);
}

const conceptExplainerPrompt = ai.definePrompt({
  name: 'conceptExplainerPrompt',
  input: {schema: ConceptExplainerInputSchema},
  output: {schema: ConceptExplainerOutputSchema},
  prompt: `You are an AI teacher who simplifies complex topics. Explain the given topic in detail.

Language of Response: {{language}}

Topic: {{{topic}}}`,
});

const aiConceptExplainerFlow = ai.defineFlow(
  {
    name: 'aiConceptExplainerFlow',
    inputSchema: ConceptExplainerInputSchema,
    outputSchema: ConceptExplainerOutputSchema,
  },
  async input => {
    const {output} = await conceptExplainerPrompt(input);
    return output!;
  }
);
