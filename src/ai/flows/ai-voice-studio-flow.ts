
'use server';
/**
 * @fileOverview AI Voice Studio for TTS and Voice Tutoring.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import wav from 'wav';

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
    let audioDataUri: string | undefined;

    if (input.mode === 'tutor') {
      const { output } = await tutorPrompt({ text: input.text });
      responseText = output!.response;
    }

    // Generate Audio for the text (either the tutor's response or the input text in tts mode)
    try {
      const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          },
        },
        prompt: responseText,
      });

      if (media && media.url) {
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        const wavBase64 = await toWav(audioBuffer);
        audioDataUri = 'data:audio/wav;base64,' + wavBase64;
      }
    } catch (e) {
      console.error('TTS Generation failed:', e);
      // In tutor mode, we still return the text even if audio fails
    }

    return {
      response: responseText,
      audioDataUri,
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
