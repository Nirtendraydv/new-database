'use server';

/**
 * @fileOverview Summarizes call transcripts to extract key discussion points, action items, and customer sentiment.
 *
 * - summarizeCallTranscript - A function that handles the call transcript summarization process.
 * - SummarizeCallTranscriptInput - The input type for the summarizeCallTranscript function.
 * - SummarizeCallTranscriptOutput - The return type for the summarizeCallTranscript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCallTranscriptInputSchema = z.object({
  transcript: z
    .string()
    .describe('The call transcript text to be summarized.'),
});
export type SummarizeCallTranscriptInput = z.infer<typeof SummarizeCallTranscriptInputSchema>;

const SummarizeCallTranscriptOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the key discussion points from the call transcript.'),
  actionItems: z
    .string()
    .describe('A list of action items identified in the call transcript.'),
  sentiment: z
    .string()
    .describe('The overall customer sentiment expressed in the call transcript.'),
});
export type SummarizeCallTranscriptOutput = z.infer<
  typeof SummarizeCallTranscriptOutputSchema
>;

export async function summarizeCallTranscript(
  input: SummarizeCallTranscriptInput
): Promise<SummarizeCallTranscriptOutput> {
  return summarizeCallTranscriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCallTranscriptPrompt',
  input: {schema: SummarizeCallTranscriptInputSchema},
  output: {schema: SummarizeCallTranscriptOutputSchema},
  prompt: `You are an AI assistant that specializes in summarizing call transcripts.

  Given the following call transcript, provide a summary of the key discussion points, identify any action items, and determine the overall customer sentiment.

  Transcript: {{{transcript}}}

  Summary:
  Action Items:
  Sentiment: `,
});

const summarizeCallTranscriptFlow = ai.defineFlow(
  {
    name: 'summarizeCallTranscriptFlow',
    inputSchema: SummarizeCallTranscriptInputSchema,
    outputSchema: SummarizeCallTranscriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
