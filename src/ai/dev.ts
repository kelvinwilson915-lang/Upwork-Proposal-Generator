import { config } from 'dotenv';
config();

import '@/ai/flows/extract-client-needs-from-job-description.ts';
import '@/ai/flows/refine-proposal-with-ai.ts';
import '@/ai/flows/augment-proposal-with-knowledge-base.ts';
import '@/ai/flows/generate-proposal-from-job-description.ts';