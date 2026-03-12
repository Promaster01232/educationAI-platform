'use server';
/**
 * @fileOverview AI Career Advisor with personalized inputs and language support.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CareerAdvisorInputSchema = z.object({
  interest: z.string().describe('The student\'s interests or passions.'),
  currentClass: z.string().describe('The student\'s current grade or class.'),
  percentage: z.string().optional().describe('The student\'s recent academic percentage or performance.'),
  language: z.enum(['English', 'Hindi']).optional().default('English').describe('The language for the roadmap.'),
});
export type CareerAdvisorInput = z.infer<typeof CareerAdvisorInputSchema>;

const CareerAdvisorOutputSchema = z.object({
  roadmap: z.string().describe('A step-by-step career roadmap.'),
  skillsToLearn: z.array(z.string()).describe('List of critical skills to master.'),
  suggestedCareers: z.array(z.string()).describe('List of potential career paths based on interests.'),
});
export type CareerAdvisorOutput = z.infer<typeof CareerAdvisorOutputSchema>;

export async function getCareerRoadmap(input: CareerAdvisorInput): Promise<CareerAdvisorOutput> {
  return aiCareerAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerAdvisorPrompt',
  input: { schema: CareerAdvisorInputSchema },
  output: { schema: CareerAdvisorOutputSchema },
  prompt: `You are an AI Career Expert. Generate a personalized career roadmap for a student.

Language of Response: {{language}}

Student Profile:
- Interests: {{interest}}
- Current Class: {{currentClass}}
{{#if percentage}}- Recent Academic Performance: {{percentage}}%{{/if}}

Please provide:
1. A detailed step-by-step roadmap from their current class to a successful career.
2. A list of 5 critical skills they should start mastering now.
3. 3 suggested career paths that align with their interests and current academic standing.`,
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
