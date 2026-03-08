'use server';
/**
 * @fileOverview A Genkit flow for generating customized quizzes and mock tests.
 *
 * - aiQuizGenerator - A function that handles the quiz generation process.
 * - AiQuizGeneratorInput - The input type for the aiQuizGenerator function.
 * - AiQuizGeneratorOutput - The return type for the aiQuizGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiQuizGeneratorInputSchema = z.object({
  topic: z
    .string()
    .describe(
      'The chapter or topic for which to generate the quiz questions.'
    ),
  numQuestions: z
    .number()
    .int()
    .min(1)
    .max(20)
    .optional()
    .default(5)
    .describe('The number of multiple-choice questions to generate.'),
});
export type AiQuizGeneratorInput = z.infer<typeof AiQuizGeneratorInputSchema>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The text of the multiple-choice question.'),
  options: z.array(z.string()).min(2).max(5).describe('An array of possible answer options for the question.'),
  correctAnswer: z
    .string()
    .describe(
      'The correct answer option for the question. Must be one of the provided options.'
    ),
  explanation: z
    .string()
    .describe(
      'A detailed explanation for the correct answer, helping the student understand the concept.'
    ),
});

const AiQuizGeneratorOutputSchema = z
  .array(QuizQuestionSchema)
  .describe('An array of generated quiz questions with their options, correct answer, and explanation.');
export type AiQuizGeneratorOutput = z.infer<
  typeof AiQuizGeneratorOutputSchema
>;

export async function aiQuizGenerator(
  input: AiQuizGeneratorInput
): Promise<AiQuizGeneratorOutput> {
  return aiQuizGeneratorFlow(input);
}

const quizGeneratorPrompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: {schema: AiQuizGeneratorInputSchema},
  output: {schema: AiQuizGeneratorOutputSchema},
  prompt: `You are an expert educator and quiz generator.

Generate a multiple-choice quiz based on the following topic and number of questions.
Each question must have between 2 and 5 options, and exactly one correct answer.
Provide a detailed explanation for each correct answer.

Topic: {{{topic}}}
Number of questions: {{{numQuestions}}}`,
});

const aiQuizGeneratorFlow = ai.defineFlow(
  {
    name: 'aiQuizGeneratorFlow',
    inputSchema: AiQuizGeneratorInputSchema,
    outputSchema: AiQuizGeneratorOutputSchema,
  },
  async input => {
    const {output} = await quizGeneratorPrompt(input);
    return output!;
  }
);
