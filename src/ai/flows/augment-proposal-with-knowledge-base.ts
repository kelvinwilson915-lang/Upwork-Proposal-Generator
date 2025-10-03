'use server';

/**
 * @fileOverview Augments a proposal with relevant snippets from a static knowledge base.
 *
 * - augmentProposalWithKnowledgeBase - A function that augments the proposal content with relevant information from the knowledge base.
 * - AugmentProposalWithKnowledgeBaseInput - The input type for the augmentProposalWithKnowledgeBase function.
 * - AugmentProposalWithKnowledgeBaseOutput - The return type for the augmentProposalWithKnowledgeBase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AugmentProposalWithKnowledgeBaseInputSchema = z.object({
  jobDescription: z.string().describe('The job description to generate a proposal for.'),
  knowledgeBaseSnippets: z.array(z.string()).describe('Relevant snippets from the knowledge base.'),
  systemPrompt: z.string().describe('The base system prompt for the proposal generator.'),
  tone: z.string().optional().describe('The tone of the proposal.'),
});

export type AugmentProposalWithKnowledgeBaseInput = z.infer<typeof AugmentProposalWithKnowledgeBaseInputSchema>;

const AugmentProposalWithKnowledgeBaseOutputSchema = z.object({
  augmentedProposal: z.string().describe('The proposal augmented with knowledge base snippets.'),
});

export type AugmentProposalWithKnowledgeBaseOutput = z.infer<typeof AugmentProposalWithKnowledgeBaseOutputSchema>;

export async function augmentProposalWithKnowledgeBase(
  input: AugmentProposalWithKnowledgeBaseInput
): Promise<AugmentProposalWithKnowledgeBaseOutput> {
  return augmentProposalWithKnowledgeBaseFlow(input);
}

const augmentProposalWithKnowledgeBasePrompt = ai.definePrompt({
  name: 'augmentProposalWithKnowledgeBasePrompt',
  input: {schema: AugmentProposalWithKnowledgeBaseInputSchema},
  output: {schema: AugmentProposalWithKnowledgeBaseOutputSchema},
  prompt: `{{systemPrompt}}\n\nContext from Knowledge Base:\n{{
    #each knowledgeBaseSnippets
  }}  - {{{this}}}\n{{\else}}
  No knowledge base snippets provided.
  {{/each}}\n\nJob Description: {{{jobDescription}}}\n\nGenerate a proposal based on the above information. Tone: {{tone}}`,
});

const augmentProposalWithKnowledgeBaseFlow = ai.defineFlow(
  {
    name: 'augmentProposalWithKnowledgeBaseFlow',
    inputSchema: AugmentProposalWithKnowledgeBaseInputSchema,
    outputSchema: AugmentProposalWithKnowledgeBaseOutputSchema,
  },
  async input => {
    const {output} = await augmentProposalWithKnowledgeBasePrompt(input);
    return {augmentedProposal: output!.augmentedProposal};
  }
);
