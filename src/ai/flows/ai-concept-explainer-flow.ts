'use server';
/**
 * @fileOverview An AI concept explainer agent.
 *
 * - explainConcept - A function that handles explaining a given topic or concept.
 * - ConceptExplainerInput - The input type for the explainConcept function.
 * - ConceptExplainerOutput - The return type for the explainConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConceptExplainerInputSchema = z.object({
  topic: z.string().describe('The topic or concept to explain.'),
});
export type ConceptExplainerInput = z.infer<typeof ConceptExplainerInputSchema>;

const ConceptExplainerOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A simplified, detailed explanation of the topic with examples, in easy-to-understand language.'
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
  prompt: `You are an AI teacher who simplifies complex academic topics.

Your task is to explain the given topic in detail, using simple language and providing clear examples to ensure understanding.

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
