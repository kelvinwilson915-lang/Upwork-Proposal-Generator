'use server';
/**
 * @fileOverview This file defines a Genkit flow for refining a proposal using AI, incorporating contextual information from a knowledge base and a system prompt.
 *
 * - refineProposalWithAI - A function that refines a proposal using AI.
 * - RefineProposalWithAIInput - The input type for the refineProposalWithAI function.
 * - RefineProposalWithAIOutput - The return type for the refineProposalWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineProposalWithAIInputSchema = z.object({
  jobDescription: z.string().describe('The job description to refine the proposal for.'),
  proposal: z.string().describe('The proposal to be refined.'),
  knowledgeBaseSnippets: z.array(z.string()).describe('Relevant snippets from the knowledge base.'),
  systemPrompt: z.string().describe('The system prompt to guide the refinement process.'),
});

export type RefineProposalWithAIInput = z.infer<typeof RefineProposalWithAIInputSchema>;

const RefineProposalWithAIOutputSchema = z.object({
  refinedProposal: z.string().describe('The refined proposal.'),
});

export type RefineProposalWithAIOutput = z.infer<typeof RefineProposalWithAIOutputSchema>;

export async function refineProposalWithAI(input: RefineProposalWithAIInput): Promise<RefineProposalWithAIOutput> {
  return refineProposalWithAIFlow(input);
}

const refineProposalPrompt = ai.definePrompt({
  name: 'refineProposalPrompt',
  input: {schema: RefineProposalWithAIInputSchema},
  output: {schema: RefineProposalWithAIOutputSchema},
  prompt: `You are an expert proposal writer. Refine the following proposal based on the job description, knowledge base snippets, and system prompt provided.

Job Description: {{{jobDescription}}}

Knowledge Base Snippets:
{{#each knowledgeBaseSnippets}}- {{{this}}}
{{/each}}

System Prompt: {{{systemPrompt}}}

Original Proposal: {{{proposal}}}

Refined Proposal:`,
});

const refineProposalWithAIFlow = ai.defineFlow(
  {
    name: 'refineProposalWithAIFlow',
    inputSchema: RefineProposalWithAIInputSchema,
    outputSchema: RefineProposalWithAIOutputSchema,
  },
  async input => {
    const {output} = await refineProposalPrompt(input);
    return {
      refinedProposal: output!.refinedProposal,
    };
  }
);
