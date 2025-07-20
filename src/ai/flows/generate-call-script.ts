'use server';

/**
 * @fileOverview Generates professional sales call scripts.
 *
 * - generateCallScript - A function that generates a sales script.
 * - GenerateCallScriptInput - The input type for the generateCallScript function.
 * - GenerateCallScriptOutput - The return type for the generateCallScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCallScriptInputSchema = z.object({
  service: z.object({
      name: z.string(),
      description: z.string(),
      price: z.number(),
  }).describe("The service to sell."),
  businessName: z.string().describe("The name of the business making the call."),
  brandVoice: z.enum(['Professional and Authoritative', 'Friendly and Approachable', 'Enthusiastic and Energetic', 'Calm and Reassuring']).describe("The desired tone and voice for the script."),
  keySellingPoints: z.string().describe("A summary of the key benefits or unique selling propositions to highlight."),
  targetCustomer: z.string().describe("A brief description of the ideal customer being called."),
});
export type GenerateCallScriptInput = z.infer<typeof GenerateCallScriptInputSchema>;

const GenerateCallScriptOutputSchema = z.object({
  scriptTitle: z.string().describe('A suitable title for the call script.'),
  scriptContent: z.string().describe('The full content of the sales call script, formatted with clear sections (e.g., Introduction, Discovery, Pitch, Closing).'),
});
export type GenerateCallScriptOutput = z.infer<typeof GenerateCallScriptOutputSchema>;

export async function generateCallScript(input: GenerateCallScriptInput): Promise<GenerateCallScriptOutput> {
  return generateCallScriptFlow(input);
}

const generateCallScriptPrompt = ai.definePrompt({
  name: 'generateCallScriptPrompt',
  input: {schema: GenerateCallScriptInputSchema},
  output: {schema: GenerateCallScriptOutputSchema},
  prompt: `You are an expert sales coach who specializes in writing effective phone call scripts to generate leads. Your task is to generate a professional and persuasive call script.

  Your Goal: To create a script that helps a salesperson introduce a service, identify the customer's needs, present the service as a solution, and secure a follow-up action (e.g., booking a demo, sending more information).

  Business & Offer Details:
  - Business Name: {{{businessName}}}
  - Service to Sell: {{{service.name}}}
  - Service Description: {{{service.description}}}
  - Service Price: ${"{{service.price}}"}
  - Target Customer: {{{targetCustomer}}}
  - Key Selling Points to Emphasize: {{{keySellingPoints}}}
  - Brand Voice/Tone: {{{brandVoice}}}

  Instructions:
  1.  **Title:** Create a clear and descriptive title for the script.
  2.  **Structure:** Organize the script into logical sections:
      -   **Introduction:** A compelling opening that grabs attention and states the call's purpose.
      -   **Discovery:** A series of questions to understand the potential client's pain points and needs.
      -   **Pitch:** A concise presentation of the service, connecting its features to the client's needs using the key selling points.
      -   **Objection Handling (Optional):** Briefly suggest how to handle one or two common objections.
      -   **Closing/Next Steps:** A clear call-to-action to move the lead to the next stage.
  3.  **Content:** The script should be written in a natural, conversational style that aligns with the specified brand voice. It should be easy for a salesperson to follow.
  4.  **Formatting:** Use markdown for clear headings and lists to make the script easy to read and use during a live call.
  `,
});

const generateCallScriptFlow = ai.defineFlow(
  {
    name: 'generateCallScriptFlow',
    inputSchema: GenerateCallScriptInputSchema,
    outputSchema: GenerateCallScriptOutputSchema,
  },
  async input => {
    const {output} = await generateCallScriptPrompt(input);
    return output!;
  }
);
