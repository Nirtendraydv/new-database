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

const GeneratePromoEmailInputSchema = z.object({
  service: z.object({
      name: z.string(),
      description: z.string(),
      price: z.number(),
      category: z.string(),
  }).describe("The service to promote."),
  targetAudience: z.string().describe("The target audience for the email."),
  specialOffer: z.string().optional().describe("Any special offer to include in the email."),
  emailStyle: z.enum(['Standard', 'Modern Minimalist', 'Bold and Graphic', 'Personal Letter']).describe("The desired visual and tonal style for the email template."),
});
export type GeneratePromoEmailInput = z.infer<typeof GeneratePromoEmailInputSchema>;

const GeneratePromoEmailOutputSchema = z.object({
  subject: z.string().describe('The subject line of the promotional email.'),
  body: z.string().describe('The HTML body content of the promotional email, styled according to the selected template.'),
});
export type GeneratePromoEmailOutput = z.infer<typeof GeneratePromoEmailOutputSchema>;

export async function generatePromoEmail(input: GeneratePromoEmailInput): Promise<GeneratePromoEmailOutput> {
  return generatePromoEmailFlow(input);
}

const generatePromoEmailPrompt = ai.definePrompt({
  name: 'generatePromoEmailPrompt',
  input: {schema: GeneratePromoEmailInputSchema},
  output: {schema: GeneratePromoEmailOutputSchema},
  prompt: `You are a marketing copywriter and designer expert. Your task is to generate a compelling promotional email for a service, tailored to a specific style.

  Service Details:
  - Name: {{{service.name}}}
  - Description: {{{service.description}}}
  - Price: \${{service.price}}
  - Category: {{{service.category}}}

  Campaign Details:
  - Target Audience: {{{targetAudience}}}
  - Email Style: {{{emailStyle}}}
  {{#if specialOffer}}
  - Special Offer: {{{specialOffer}}}
  {{/if}}

  Instructions:
  1.  **Write a clear and enticing subject line.**
  2.  **Generate the email body in HTML format.** The HTML should be modern, responsive, and include inline CSS for compatibility with email clients.
  3.  **Adhere to the selected Email Style:**
      -   **Standard:** A clean, professional layout. Balanced text and images. Clear call-to-action button.
      -   **Modern Minimalist:** Lots of white space, simple typography (e.g., sans-serif), a single accent color, and a sleek design. Focus on a single, clear message.
      -   **Bold and Graphic:** Use strong headlines, vibrant colors, and possibly a background color. The design should be eye-catching and energetic.
      -   **Personal Letter:** Write in a more conversational, friendly tone. Less formal HTML structure, more like a personal message from one person to another. Avoid corporate jargon.
  4.  **Content:** Highlight the key benefits of the service. If a special offer is provided, feature it prominently.
  5.  **Call-to-Action:** Include a clear, styled call-to-action button (e.g., \`<a href="#" style="...">Learn More</a>\`).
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
