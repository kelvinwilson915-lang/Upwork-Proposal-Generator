'use server';

/**
 * @fileOverview Extracts the top 3 client needs from a job description.
 *
 * - extractClientNeeds - A function that extracts the client needs from the job description.
 * - ExtractClientNeedsInput - The input type for the extractClientNeeds function.
 * - ExtractClientNeedsOutput - The return type for the extractClientNeeds function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractClientNeedsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to extract client needs from.'),
});
export type ExtractClientNeedsInput = z.infer<typeof ExtractClientNeedsInputSchema>;

const ExtractClientNeedsOutputSchema = z.object({
  summary: z
    .array(z.string())
    .describe('A summary of the top 3 client needs, as an array of strings.'),
});
export type ExtractClientNeedsOutput = z.infer<typeof ExtractClientNeedsOutputSchema>;

export async function extractClientNeeds(input: ExtractClientNeedsInput): Promise<ExtractClientNeedsOutput> {
  return extractClientNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractClientNeedsPrompt',
  input: {schema: ExtractClientNeedsInputSchema},
  output: {schema: ExtractClientNeedsOutputSchema},
  prompt: `You are a professional proposal writer and senior freelance consultant.

  Your mission is to analyze the following job description and extract the top 3 client needs.
  Return the client needs as a JSON array of strings.

  Job Description: {{{jobDescription}}}

  The output MUST be a JSON array of strings, and nothing else.
`,
  config: {
    model: 'googleai/gemini-2.5-flash',
    temperature: 0.3,
    maxOutputTokens: 256,
  },
});

const extractClientNeedsFlow = ai.defineFlow(
  {
    name: 'extractClientNeedsFlow',
    inputSchema: ExtractClientNeedsInputSchema,
    outputSchema: ExtractClientNeedsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
