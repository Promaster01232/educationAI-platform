'use server';
/**
 * @fileOverview AI Career Advisor for generating personalized roadmaps.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CareerAdvisorInputSchema = z.object({
  careerGoal: z.string().describe('The student\'s target career (e.g., Software Engineer).'),
  currentSkills: z.string().optional().describe('The student\'s existing skills or education level.'),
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
  prompt: `You are an AI Career Expert. Generate a personalized step-by-step career roadmap for a student aiming to become a {{careerGoal}}.
{{#if currentSkills}}Current background: {{currentSkills}}{{/if}}

Provide a detailed roadmap and a list of specific skills they need to learn.`,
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
