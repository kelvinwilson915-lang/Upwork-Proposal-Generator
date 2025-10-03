import { FileText } from 'lucide-react';
import { getKnowledgeBase } from '@/lib/kb';
import ProposalGenerator from '@/components/proposal-generator';

export default function Home() {
  const sampleJobs = getKnowledgeBase();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <nav className="flex w-full flex-row items-center gap-6 text-lg font-medium md:text-sm">
          <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
          >
            <FileText className="h-6 w-6" />
            <span className="font-headline text-xl">Proposal Pilot</span>
          </a>
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-6xl gap-2">
          <h1 className="font-headline text-3xl font-semibold">
            Upwork Proposal Generator
          </h1>
          <p className="text-muted-foreground">
            Paste a job description from Upwork and let AI write a winning proposal for you.
          </p>
        </div>
        <ProposalGenerator sampleJobs={sampleJobs} />
      </main>
    </div>
  );
}
