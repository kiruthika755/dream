'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a drawing based on a user's dream description.
 *
 * - generateDreamDrawing - A function that takes dream text and returns a data URI of a generated image.
 * - GenerateDreamDrawingInput - The input type for the generateDreamDrawing function.
 * - GenerateDreamDrawingOutput - The return type for the generateDreamDrawing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDreamDrawingInputSchema = z.object({
  dreamText: z
    .string()
    .describe('The text description of the dream to visualize.'),
});
export type GenerateDreamDrawingInput = z.infer<typeof GenerateDreamDrawingInputSchema>;

const GenerateDreamDrawingOutputSchema = z.object({
  drawingDataUri:
    z.string().describe("The drawing of the dream, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type GenerateDreamDrawingOutput = z.infer<typeof GenerateDreamDrawingOutputSchema>;

export async function generateDreamDrawing(input: GenerateDreamDrawingInput): Promise<GenerateDreamDrawingOutput> {
  return generateDreamDrawingFlow(input);
}

const generateDreamDrawingPrompt = ai.definePrompt({
  name: 'generateDreamDrawingPrompt',
  input: {schema: GenerateDreamDrawingInputSchema},
  output: {schema: GenerateDreamDrawingOutputSchema},
  prompt: `Given the following dream description, generate a drawing that visually represents the dream. The drawing should be a data URI with base64 encoding.

Dream Description: {{{dreamText}}}`, // Ensure dreamText is correctly accessed
});

const generateDreamDrawingFlow = ai.defineFlow(
  {
    name: 'generateDreamDrawingFlow',
    inputSchema: GenerateDreamDrawingInputSchema,
    outputSchema: GenerateDreamDrawingOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.dreamText,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    return {
      drawingDataUri: media!.url,
    };
  }
);
