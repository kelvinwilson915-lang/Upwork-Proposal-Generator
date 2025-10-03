'use client';

import { useActionState } from 'react';
import type { KnowledgeBaseEntry, GeneratorState } from '@/lib/types';
import { generateProposalAction } from '@/app/actions';
import InputPanel from '@/components/input-panel';
import ResultsPanel from '@/components/results-panel';

const initialState: GeneratorState = {
  status: 'initial',
  data: null,
  error: null,
  originalJobDescription: null,
};

type ProposalGeneratorProps = {
  sampleJobs: KnowledgeBaseEntry[];
};

export default function ProposalGenerator({
  sampleJobs,
}: ProposalGeneratorProps) {
  const [state, formAction] = useActionState(generateProposalAction, initialState);

  return (
    <form
      action={formAction}
      className="grid w-full max-w-6xl flex-1 gap-8 md:grid-cols-2 lg:grid-cols-5"
    >
      <div className="lg:col-span-2">
        <InputPanel sampleJobs={sampleJobs} state={state} />
      </div>
      <div className="lg:col-span-3">
        <ResultsPanel state={state} />
      </div>
    </form>
  );
}
