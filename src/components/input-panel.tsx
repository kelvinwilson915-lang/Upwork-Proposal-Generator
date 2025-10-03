'use client';

import { useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { WandSparkles, AlertCircle } from 'lucide-react';
import type { KnowledgeBaseEntry, GeneratorState } from '@/lib/types';
import { getKnowledgeBaseEntry } from '@/lib/kb';
import { Checkbox } from './ui/checkbox';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Generating...' : <><WandSparkles className="mr-2 h-4 w-4" /> Generate Proposal</>}
    </Button>
  );
}

type InputPanelProps = {
  sampleJobs: KnowledgeBaseEntry[];
  state: GeneratorState;
  formAction: (payload: FormData) => void;
};

export default function InputPanel({ sampleJobs, state, formAction }: InputPanelProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleSampleChange = (id: string) => {
    if (id === 'none') {
      if (textAreaRef.current) {
        textAreaRef.current.value = '';
      }
      return;
    }
    const entry = getKnowledgeBaseEntry(id);
    if (entry && textAreaRef.current) {
      textAreaRef.current.value = entry.job_snippet;
    }
  };
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            formRef.current?.requestSubmit();
        }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => {
        document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <form ref={formRef} action={formAction}>
        <Card className="sticky top-20">
        <CardHeader>
            <CardTitle className="font-headline">Job Description</CardTitle>
            <CardDescription>
            Paste the job description below. You can also start with a sample.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
            <div className="grid gap-2">
            <Label htmlFor="sample-job">Load a sample</Label>
            <Select onValueChange={handleSampleChange}>
                <SelectTrigger id="sample-job">
                <SelectValue placeholder="Select a sample job..." />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="none">-- None --</SelectItem>
                {sampleJobs.map(job => (
                    <SelectItem key={job.id} value={job.id}>
                    {job.category}: {job.job_snippet.substring(0, 50)}...
                    </SelectItem>
                ))}
                </SelectContent>
            </Select>
            </div>
            <div className="grid gap-2">
            <Label htmlFor="job-description">Job Description</Label>
            <Textarea
                id="job-description"
                name="jobDescription"
                ref={textAreaRef}
                placeholder="e.g. 'We need a skilled React developer to build a responsive landing page...'"
                className="min-h-[200px]"
                required
            />
            </div>
            <div className="grid gap-2">
            <Label htmlFor="tone">Tone</Label>
            <Select name="tone" defaultValue="professional">
                <SelectTrigger id="tone">
                <SelectValue placeholder="Select a tone" />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                <SelectItem value="direct">Direct</SelectItem>
                </SelectContent>
            </Select>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="upwork-copy" name="upworkCopy" />
                <Label htmlFor="upwork-copy">Generate Upwork-ready copy</Label>
            </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
            {state.status === 'error' && state.error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                </Alert>
            )}
            <SubmitButton />
            <p className="text-xs text-muted-foreground">
            By submitting, you consent to AI-generated suggestions and processing of text. Use `Ctrl+Enter` or `Cmd+Enter` to submit.
            </p>
        </CardFooter>
        </Card>
    </form>
  );
}
