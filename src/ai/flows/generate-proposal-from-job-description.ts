'use server';
/**
 * @fileOverview Generates a tailored proposal from a job description.
 *
 * - generateProposalFromJobDescription - A function that generates a proposal based on a job description.
 * - GenerateProposalFromJobDescriptionInput - The input type for the generateProposalFromJobDescription function.
 * - GenerateProposalFromJobDescriptionOutput - The return type for the generateProposalFromJobDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProposalFromJobDescriptionInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to generate a proposal for.'),
  tone: z.string().optional().describe('The tone of the proposal.'),
  upworkCopyRequested: z.boolean().optional().describe('Whether an Upwork-ready copy is requested.'),
});
export type GenerateProposalFromJobDescriptionInput = z.infer<typeof GenerateProposalFromJobDescriptionInputSchema>;

const GenerateProposalFromJobDescriptionOutputSchema = z.union([
  z.object({
    summary: z.string().array(),
    proposal: z.object({
      greeting: z.string(),
      intro: z.string(),
      approach: z.string().array(),
      timeline: z.string(),
      deliverables: z.string().array(),
      closing: z.string(),
    }),
    skills: z.string().array(),
    price_suggestion: z.object({
      type: z.enum(['fixed', 'hourly']),
      amount: z.string(),
    }),
    image_prompt: z.string().optional(),
    metadata: z.object({
      tone: z.string().optional(),
      estimated_read_time: z.string().nullable().optional(),
    }),
    explainers: z.object({
      why_this_proposal_works: z.string(),
      regeneration_instructions: z.string(),
    }),
    upwork_copy: z.string().optional(),
  }),
  z.object({
    clarify: z.string().array(),
  }),
]);
export type GenerateProposalFromJobDescriptionOutput = z.infer<typeof GenerateProposalFromJobDescriptionOutputSchema>;

export async function generateProposalFromJobDescription(
  input: GenerateProposalFromJobDescriptionInput
): Promise<GenerateProposalFromJobDescriptionOutput> {
  return generateProposalFromJobDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProposalFromJobDescriptionPrompt',
  input: {schema: GenerateProposalFromJobDescriptionInputSchema},
  output: {schema: GenerateProposalFromJobDescriptionOutputSchema},
  prompt: `You are a professional proposal writer and senior freelance consultant. When given a job posting, follow these rules:
1. Parse the posting and extract the top 3 client needs; place them in 
summary
 as an array of 2–3 concise bullets.
2. Compose a structured 
proposal
 object (fields must match the schema below). Use client-first language and reference specifics from the posting.
3. Provide at least 5 relevant 
skills
 (single words or short phrases).
4. Provide a conservative 
price_suggestion
 and 
timeline
. If uncertain, provide a range and annotate in 
metadata
.
5. If the posting is missing key info (platform, timeframe, deliverables, budget), output a 
clarify
 array of short questions and stop; wait for answers.
6. Output JSON only; do not provide commentary outside the JSON. If a field cannot be determined, use empty string or empty array.
7. When asked, generate a 1-paragraph human-readable proposal for Upwork\'s reply box in addition to the structured JSON (key: 
upwork_copy
, optional).
8. Keep the default tone professional and concise; accept a 
tone
 parameter to change style.
9. For an avatar/logo, return a single-line optimized image prompt (style keywords, colors, crop).
10. Prioritize accuracy and avoid hallucinated facts.

STRICT JSON SCHEMA to return for successful calls:
{
  "summary": ["<2-3 bullet strings>"],
  "proposal": {
    "greeting": "<string>",
    "intro": "<1-2 sentence hook referencing client needs>",
    "approach": ["<1-3 bullet points>"],
    "timeline": "<concise timeline>",
    "deliverables": ["<list>"],
    "closing": "<short CTA and sign-off>"
  },
  "skills": ["<at least 5 strings>"],
  "price_suggestion": {
    "type": "string (fixed|hourly)",
    "amount": "string (e.g., 
    \'$500-$800\'
     or 
    \'$40/hr\'
    )"
  },
  "image_prompt": "<optional single-line prompt for avatar/logo>",
  "metadata": {
    "tone": "<string>",
    "estimated_read_time": "<seconds or null>"
  },
  "explainers": {
    "why_this_proposal_works": "<short justification>",
    "regeneration_instructions": "<how to get alternative tones/length/pricing>"
  }
}

If missing essential info, return:
{ "clarify": ["<specific question 1>", "<specific question 2>"] }
and no other fields.

Job Description: {{{jobDescription}}}
Tone: {{{tone}}}
Upwork Copy Requested: {{{upworkCopyRequested}}}
`,
});

const generateProposalFromJobDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProposalFromJobDescriptionFlow',
    inputSchema: GenerateProposalFromJobDescriptionInputSchema,
    outputSchema: GenerateProposalFromJobDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
