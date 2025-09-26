'use server';

/**
 * @fileOverview AI story generation flow.
 *
 * - generateDreamStory - A function that generates a story from a dream description.
 * - GenerateDreamStoryInput - The input type for the generateDreamStory function.
 * - GenerateDreamStoryOutput - The return type for the generateDreamStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDreamStoryInputSchema = z.object({
  dream: z.string().describe('The dream description provided by the user.'),
});

export type GenerateDreamStoryInput = z.infer<typeof GenerateDreamStoryInputSchema>;

const GenerateDreamStoryOutputSchema = z.object({
  story: z.string().describe('The generated story based on the dream.'),
});

export type GenerateDreamStoryOutput = z.infer<typeof GenerateDreamStoryOutputSchema>;

export async function generateDreamStory(input: GenerateDreamStoryInput): Promise<GenerateDreamStoryOutput> {
  return generateDreamStoryFlow(input);
}

const generateDreamStoryPrompt = ai.definePrompt({
  name: 'generateDreamStoryPrompt',
  input: {schema: GenerateDreamStoryInputSchema},
  output: {schema: GenerateDreamStoryOutputSchema},
  prompt: `You are a creative story writer. Please write a story based on the following dream description:\n\n{{{dream}}}`,
});

const generateDreamStoryFlow = ai.defineFlow(
  {
    name: 'generateDreamStoryFlow',
    inputSchema: GenerateDreamStoryInputSchema,
    outputSchema: GenerateDreamStoryOutputSchema,
  },
  async input => {
    const {output} = await generateDreamStoryPrompt(input);
    return output!;
  }
);
