'use server';

import { generateProposalFromJobDescription } from '@/ai/flows/generate-proposal-from-job-description';
import type { GeneratorState } from '@/lib/types';
import { z } from 'zod';

const InputSchema = z.object({
  jobDescription: z.string().min(50, 'Job description must be at least 50 characters.').max(3000, 'Job description must be less than 3000 characters.'),
  tone: z.string().optional(),
  upworkCopy: z.string().optional(),
});

export async function generateProposalAction(
  prevState: GeneratorState,
  formData: FormData
): Promise<GeneratorState> {
  const validatedFields = InputSchema.safeParse({
    jobDescription: formData.get('jobDescription'),
    tone: formData.get('tone'),
    upworkCopy: formData.get('upworkCopy'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      status: 'error',
      error: validatedFields.error.flatten().fieldErrors.jobDescription?.[0] ?? 'Invalid input.',
      data: null,
    };
  }

  const { jobDescription, tone } = validatedFields.data;
  const upworkCopyRequested = formData.get('upworkCopy') === 'on';

  try {
    const result = await generateProposalFromJobDescription({
      jobDescription,
      tone: tone || 'professional',
      upworkCopyRequested,
    });

    if ('clarify' in result) {
      return {
        status: 'clarify',
        data: result,
        error: null,
        originalJobDescription: jobDescription,
      };
    }

    return {
      status: 'success',
      data: result,
      error: null,
      originalJobDescription: jobDescription,
    };
  } catch (e: any) {
    console.error(e);
    return {
      ...prevState,
      status: 'error',
      error: e.message || 'An unexpected error occurred.',
      data: null,
    };
  }
}
