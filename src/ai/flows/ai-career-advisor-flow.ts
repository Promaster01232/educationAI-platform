'use server';
/**
 * @fileOverview AI Career Advisor with language support.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CareerAdvisorInputSchema = z.object({
  careerGoal: z.string().describe('The target career.'),
  currentSkills: z.string().optional().describe('Existing skills.'),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the roadmap.'),
});
export type CareerAdvisorInput = z.infer<typeof CareerAdvisorInputSchema>;

const CareerAdvisorOutputSchema = z.object({
  roadmap: z.string().describe('A step-by-step career roadmap.'),
  skillsToLearn: z.array(z.string()).describe('List of critical skills to master.'),
});
export type CareerAdvisorOutput = z.infer<typeof CareerAdvisorOutputSchema>;

export async function getCareerRoadmap(input: CareerAdvisorInput): Promise<CareerAdvisorOutput> {
  return aiCareerAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerAdvisorPrompt',
  input: { schema: CareerAdvisorInputSchema },
  output: { schema: CareerAdvisorOutputSchema },
  prompt: `You are an AI Career Expert. Generate a personalized career roadmap.

Language of Response: {{language}}

Career Goal: {{careerGoal}}
{{#if currentSkills}}Current background: {{currentSkills}}{{/if}}`,
});

const aiCareerAdvisorFlow = ai.defineFlow(
  {
    name: 'aiCareerAdvisorFlow',
    inputSchema: CareerAdvisorInputSchema,
    outputSchema: CareerAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
