'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a comic strip from a dream description.
 *
 * It includes:
 * - `generateDreamComic`: An asynchronous function that takes a dream description as input and returns a comic strip data URI.
 * - `GenerateDreamComicInput`: The input type for the `generateDreamComic` function.
 * - `GenerateDreamComicOutput`: The output type for the `generateDreamComic` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDreamComicInputSchema = z.object({
  dreamDescription: z
    .string()
    .describe('A detailed description of the dream to be converted into a comic strip.'),
});

export type GenerateDreamComicInput = z.infer<typeof GenerateDreamComicInputSchema>;

const GenerateDreamComicOutputSchema = z.object({
  comicDataUri: z
    .string()
    .describe(
      'The comic strip generated from the dream description, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // e.g., data:image/png;base64,iVBORw0KGgoAAA...
    ),
});

export type GenerateDreamComicOutput = z.infer<typeof GenerateDreamComicOutputSchema>;

export async function generateDreamComic(input: GenerateDreamComicInput): Promise<GenerateDreamComicOutput> {
  return generateDreamComicFlow(input);
}

const generateDreamComicPrompt = ai.definePrompt({
  name: 'generateDreamComicPrompt',
  input: {schema: GenerateDreamComicInputSchema},
  output: {schema: GenerateDreamComicOutputSchema},
  prompt: `You are an AI that specializes in creating comic strips from dream descriptions.

  Given the following dream description, generate a comic strip that visually represents the dream.

  Dream Description: {{{dreamDescription}}}

  The comic strip should be engaging and reflect the tone and key events of the dream.

  Return the comic strip as a data URI.
  `,
});

const generateDreamComicFlow = ai.defineFlow(
  {
    name: 'generateDreamComicFlow',
    inputSchema: GenerateDreamComicInputSchema,
    outputSchema: GenerateDreamComicOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {
          text: `Create a comic strip based on the following dream description: ${input.dreamDescription}. Focus on key events and engaging visuals.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    if (!media?.url) {
      throw new Error('No comic strip was generated.');
    }

    return {comicDataUri: media.url};
  }
);
