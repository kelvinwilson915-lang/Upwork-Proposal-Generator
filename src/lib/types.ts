import { type GenerateProposalFromJobDescriptionOutput } from '@/ai/flows/generate-proposal-from-job-description';

export type KnowledgeBaseEntry = {
  id: string;
  category: string;
  job_snippet: string;
  tags: string[];
  skills: string[];
};

export type ProposalResponse = GenerateProposalFromJobDescriptionOutput;

export type SuccessfulProposalResponse = Extract<
  ProposalResponse,
  { proposal: any }
>;
export type ClarificationRequiredResponse = Extract<
  ProposalResponse,
  { clarify: any }
>;

export type GeneratorState = {
  status: 'initial' | 'loading' | 'success' | 'clarify' | 'error';
  data: ProposalResponse | null;
  error: string | null;
  originalJobDescription: string | null;
};
