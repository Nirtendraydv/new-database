'use server';

/**
 * @fileOverview Generates promotional vouchers using AI.
 *
 * - generateVoucher - A function that generates a promotional voucher.
 * - GenerateVoucherInput - The input type for the generateVoucher function.
 * - GenerateVoucherOutput - The return type for the generateVoucher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVoucherInputSchema = z.object({
  discountPercentage: z
    .number()
    .describe('The discount percentage for the voucher.'),
  termsAndConditions: z
    .string()
    .describe('The terms and conditions for the voucher.'),
  businessName: z.string().describe('The name of the business.'),
  productOrService: z.string().describe('The product or service being offered.'),
});
export type GenerateVoucherInput = z.infer<typeof GenerateVoucherInputSchema>;

const GenerateVoucherOutputSchema = z.object({
  voucherCode: z.string().describe('The generated voucher code.'),
  voucherDescription: z.string().describe('A description of the voucher.'),
});
export type GenerateVoucherOutput = z.infer<typeof GenerateVoucherOutputSchema>;

export async function generateVoucher(input: GenerateVoucherInput): Promise<GenerateVoucherOutput> {
  return generateVoucherFlow(input);
}

const generateVoucherPrompt = ai.definePrompt({
  name: 'generateVoucherPrompt',
  input: {schema: GenerateVoucherInputSchema},
  output: {schema: GenerateVoucherOutputSchema},
  prompt: `You are a marketing expert specializing in creating promotional vouchers.

  Generate a voucher code and a description for the following promotion:

  Business Name: {{{businessName}}}
  Product/Service: {{{productOrService}}}
  Discount Percentage: {{{discountPercentage}}}%
  Terms and Conditions: {{{termsAndConditions}}}

  Voucher Code:`, // Ensure the generated voucher code is included
});

const generateVoucherFlow = ai.defineFlow(
  {
    name: 'generateVoucherFlow',
    inputSchema: GenerateVoucherInputSchema,
    outputSchema: GenerateVoucherOutputSchema,
  },
  async input => {
    const {output} = await generateVoucherPrompt(input);
    return output!;
  }
);
