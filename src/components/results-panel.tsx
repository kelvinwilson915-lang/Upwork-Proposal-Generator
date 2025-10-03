'use client';

import {
  AlertCircle,
  ClipboardCopy,
  Download,
  HelpCircle,
  Lightbulb,
  List,
  Sparkles,
  Target,
  ThumbsUp,
  Clock,
  DollarSign,
  FileText,
  User,
  CheckCircle,
  Rocket
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ClarificationRequiredResponse,
  GeneratorState,
  SuccessfulProposalResponse,
} from '@/lib/types';
import ProposalCard from './proposal-card';
import { useToast } from '@/hooks/use-toast';

function InitialState() {
  return (
    <div className="flex h-full items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <Sparkles className="h-12 w-12 text-muted-foreground" />
        <h3 className="font-headline text-2xl font-bold tracking-tight">
          Your Proposal Awaits
        </h3>
        <p className="text-sm text-muted-foreground">
          Fill in the job description to generate your proposal.
        </p>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4">
      <ProposalCard title="Loading..." icon={<Sparkles />}>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </ProposalCard>
      <ProposalCard title="Loading..." icon={<Sparkles />}>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      </ProposalCard>
      <ProposalCard title="Loading..." icon={<Sparkles />}>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
      </ProposalCard>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Generation Failed</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}

function ClarifyState({
  data,
}: {
  data: ClarificationRequiredResponse;
}) {
  return (
    <ProposalCard
      title="Clarification Needed"
      icon={<HelpCircle />}
      className="border-amber-500/50 bg-amber-50/20 dark:bg-amber-900/10"
    >
      <p className="mb-4 text-sm text-muted-foreground">
        The AI needs more information to create a great proposal. Please add details about the following points to the job description and try again:
      </p>
      <ul className="space-y-2">
        {data.clarify.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <HelpCircle className="mt-1 h-4 w-4 flex-shrink-0 text-amber-600" />
            <span className="font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </ProposalCard>
  );
}

function SuccessState({ data }: { data: SuccessfulProposalResponse }) {
    const { toast } = useToast();
    const { proposal, summary, skills, price_suggestion, explainers, upwork_copy, metadata } = data;

    const fullProposalText = `
${proposal.greeting}

${proposal.intro}

My Approach:
${proposal.approach.map(item => `- ${item}`).join('\n')}

Timeline: ${proposal.timeline}

Deliverables:
${proposal.deliverables.map(item => `- ${item}`).join('\n')}

${proposal.closing}
    `.trim();

    const copyToClipboard = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Copied to clipboard!",
            description: `${type} has been copied.`,
        });
    }

  return (
    <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => copyToClipboard(JSON.stringify(data, null, 2), "JSON")}>
                <ClipboardCopy className="mr-2 h-4 w-4"/>
                Copy JSON
            </Button>
            {upwork_copy && (
                <Button variant="outline" size="sm" onClick={() => copyToClipboard(upwork_copy, "Upwork copy")}>
                    <ClipboardCopy className="mr-2 h-4 w-4"/>
                    Copy Upwork Proposal
                </Button>
            )}
             <Button variant="outline" size="sm" onClick={() => copyToClipboard(fullProposalText, "Full proposal text")}>
                <ClipboardCopy className="mr-2 h-4 w-4"/>
                Copy Full Text
            </Button>
        </div>

      <ProposalCard title="Client Needs Summary" icon={<Target />}>
        <ul className="space-y-2">
          {summary.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ProposalCard>
      
      {upwork_copy && (
          <ProposalCard title="Upwork Proposal" icon={<Rocket />}>
              <p className="whitespace-pre-wrap text-sm text-muted-foreground">{upwork_copy}</p>
          </ProposalCard>
      )}

      <ProposalCard title="Your Proposal" icon={<FileText />}>
        <div className="space-y-4">
            <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><User className="w-4 h-4 text-primary" />Greeting</h4>
                <p className="text-sm text-muted-foreground">{proposal.greeting}</p>
            </div>
            <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-primary" />Introduction</h4>
                <p className="text-sm text-muted-foreground">{proposal.intro}</p>
            </div>
            <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" />Approach</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {proposal.approach.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </div>
             <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><List className="w-4 h-4 text-primary" />Deliverables</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {proposal.deliverables.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </div>
             <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><ThumbsUp className="w-4 h-4 text-primary" />Closing</h4>
                <p className="text-sm text-muted-foreground">{proposal.closing}</p>
            </div>
        </div>
      </ProposalCard>
      
      <div className="grid gap-6 md:grid-cols-2">
        <ProposalCard title="Timeline" icon={<Clock />}>
            <p>{proposal.timeline}</p>
        </ProposalCard>
        <ProposalCard title="Price Suggestion" icon={<DollarSign />}>
            <div><Badge variant="secondary" className="capitalize mr-2">{price_suggestion.type}</Badge> {price_suggestion.amount}</div>
        </ProposalCard>
      </div>

      <ProposalCard title="Suggested Skills" icon={<Sparkles />}>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <Badge key={index} variant="outline">
              {skill}
            </Badge>
          ))}
        </div>
      </ProposalCard>

      <ProposalCard
        title="Why this proposal works"
        icon={<Lightbulb />}
        className="bg-primary/5 dark:bg-primary/10"
      >
        <p className="text-sm text-muted-foreground">
          {explainers.why_this_proposal_works}
        </p>
      </ProposalCard>
    </div>
  );
}

export default function ResultsPanel({ state }: { state: GeneratorState }) {
  switch (state.status) {
    case 'initial':
      return <InitialState />;
    case 'loading':
      return <LoadingState />;
    case 'error':
      return <ErrorState message={state.error ?? 'An unknown error occurred.'} />;
    case 'clarify':
      return <ClarifyState data={state.data as ClarificationRequiredResponse} />;
    case 'success':
      return <SuccessState data={state.data as SuccessfulProposalResponse} />;
    default:
      return <InitialState />;
  }
}
