'use server';
/**
 * @fileOverview AI Voice Studio for TTS and Voice Tutoring.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const VoiceStudioInputSchema = z.object({
  text: z.string().describe('The text to convert to speech or the query for the tutor.'),
  mode: z.enum(['tts', 'tutor']).describe('Whether to use TTS or the Tutor mode.'),
});
export type VoiceStudioInput = z.infer<typeof VoiceStudioInputSchema>;

const VoiceStudioOutputSchema = z.object({
  response: z.string().describe('The text response from the tutor (if in tutor mode).'),
  audioDataUri: z.string().optional().describe('The generated audio in data URI format (WAV).'),
});
export type VoiceStudioOutput = z.infer<typeof VoiceStudioOutputSchema>;

export async function voiceStudio(input: VoiceStudioInput): Promise<VoiceStudioOutput> {
  return aiVoiceStudioFlow(input);
}

const tutorPrompt = ai.definePrompt({
  name: 'voiceTutorPrompt',
  input: { schema: z.object({ text: z.string() }) },
  output: { schema: z.object({ response: z.string() }) },
  prompt: `You are an AI Voice Tutor. Respond to the following student query concisely and clearly as if you are speaking to them.
Query: {{{text}}}`,
});

const aiVoiceStudioFlow = ai.defineFlow(
  {
    name: 'aiVoiceStudioFlow',
    inputSchema: VoiceStudioInputSchema,
    outputSchema: VoiceStudioOutputSchema,
  },
  async (input) => {
    let responseText = input.text;
    
    if (input.mode === 'tutor') {
      const { output } = await tutorPrompt({ text: input.text });
      responseText = output!.response;
    }

    // TTS implementation would typically go here using gemini-2.5-flash-preview-tts
    // For now, we return the text response. 
    // In a real scenario, we'd use the TTS model as shown in the developer instructions.
    
    return {
      response: responseText,
    };
  }
);
