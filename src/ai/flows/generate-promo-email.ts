'use server';

/**
 * @fileOverview Generates promotional emails for services.
 *
 * - generatePromoEmail - A function that generates a promotional email.
 * - GeneratePromoEmailInput - The input type for the generatePromoEmail function.
 * - GeneratePromoEmailOutput - The return type for the generatePromoEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { type Service } from '@/lib/data';

const GeneratePromoEmailInputSchema = z.object({
  service: z.object({
      name: z.string(),
      description: z.string(),
      price: z.number(),
      category: z.string(),
  }).describe("The service to promote."),
  targetAudience: z.string().describe("The target audience for the email."),
  specialOffer: z.string().optional().describe("Any special offer to include in the email."),
});
export type GeneratePromoEmailInput = z.infer<typeof GeneratePromoEmailInputSchema>;

const GeneratePromoEmailOutputSchema = z.object({
  subject: z.string().describe('The subject line of the promotional email.'),
  body: z.string().describe('The HTML body content of the promotional email.'),
});
export type GeneratePromoEmailOutput = z.infer<typeof GeneratePromoEmailOutputSchema>;

export async function generatePromoEmail(input: GeneratePromoEmailInput): Promise<GeneratePromoEmailOutput> {
  return generatePromoEmailFlow(input);
}

const generatePromoEmailPrompt = ai.definePrompt({
  name: 'generatePromoEmailPrompt',
  input: {schema: GeneratePromoEmailInputSchema},
  output: {schema: GeneratePromoEmailOutputSchema},
  prompt: `You are a marketing copywriter expert. Your task is to generate a compelling promotional email for a service.

  Service Details:
  - Name: {{{service.name}}}
  - Description: {{{service.description}}}
  - Price: ${"{{service.price}}"}
  - Category: {{{service.category}}}

  Campaign Details:
  - Target Audience: {{{targetAudience}}}
  {{#if specialOffer}}
  - Special Offer: {{{specialOffer}}}
  {{/if}}

  - Write a clear and enticing subject line.
  - The email body should be in HTML format.
  - Highlight the key benefits of the service.
  - If a special offer is provided, make sure to feature it prominently.
  - Include a clear call-to-action (e.g., a button to learn more or sign up).
  - The tone should be professional yet persuasive.
  `,
});

const generatePromoEmailFlow = ai.defineFlow(
  {
    name: 'generatePromoEmailFlow',
    inputSchema: GeneratePromoEmailInputSchema,
    outputSchema: GeneratePromoEmailOutputSchema,
  },
  async input => {
    const {output} = await generatePromoEmailPrompt(input);
    return output!;
  }
);
