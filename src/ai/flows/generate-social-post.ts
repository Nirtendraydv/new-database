'use server';

/**
 * @fileOverview Generates social media posts using AI.
 *
 * - generateSocialPost - A function that generates a social media post.
 * - GenerateSocialPostInput - The input type for the generateSocialPost function.
 * - GenerateSocialPostOutput - The return type for the generateSocialPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialPostInputSchema = z.object({
  topic: z.string().describe('The main topic or message of the social media post.'),
  platform: z.enum(['Twitter', 'Facebook', 'LinkedIn']).describe('The social media platform for which the post is being generated.'),
  tone: z.enum(['Professional', 'Casual', 'Witty', 'Enthusiastic']).describe('The desired tone of voice for the post.'),
});
export type GenerateSocialPostInput = z.infer<typeof GenerateSocialPostInputSchema>;

const GenerateSocialPostOutputSchema = z.object({
  postContent: z.string().describe('The generated content for the social media post.'),
  hashtags: z.string().describe('A string of relevant hashtags, separated by spaces.'),
});
export type GenerateSocialPostOutput = z.infer<typeof GenerateSocialPostOutputSchema>;

export async function generateSocialPost(input: GenerateSocialPostInput): Promise<GenerateSocialPostOutput> {
  return generateSocialPostFlow(input);
}

const generateSocialPostPrompt = ai.definePrompt({
  name: 'generateSocialPostPrompt',
  input: {schema: GenerateSocialPostInputSchema},
  output: {schema: GenerateSocialPostOutputSchema},
  prompt: `You are a social media marketing expert. Your task is to generate a compelling social media post based on the user's requirements.

  Platform: {{{platform}}}
  Tone: {{{tone}}}
  Topic: {{{topic}}}

  - Tailor the post content to be optimal for the specified platform (e.g., character limits for Twitter).
  - Adopt the specified tone of voice.
  - Generate a set of relevant hashtags to maximize reach.
  - The post content should be engaging and encourage interaction.
  - The hashtags should be a single string, with each hashtag starting with # and separated by a space.
  `,
});

const generateSocialPostFlow = ai.defineFlow(
  {
    name: 'generateSocialPostFlow',
    inputSchema: GenerateSocialPostInputSchema,
    outputSchema: GenerateSocialPostOutputSchema,
  },
  async input => {
    const {output} = await generateSocialPostPrompt(input);
    return output!;
  }
);
