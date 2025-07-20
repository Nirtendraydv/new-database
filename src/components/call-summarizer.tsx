'use client';

import { useState } from 'react';
import { summarizeCallTranscript, type SummarizeCallTranscriptOutput } from '@/ai/flows/summarize-call';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Separator } from './ui/separator';

export function CallSummarizer() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummarizeCallTranscriptOutput | null>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!transcript.trim()) {
      toast({
        variant: 'destructive',
        title: 'Transcript is empty',
        description: 'Please paste a transcript to summarize.',
      });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const summary = await summarizeCallTranscript({ transcript });
      setResult(summary);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error summarizing transcript',
        description: 'An unexpected error occurred. Please try again.',
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Call Summarizer</CardTitle>
        <CardDescription>
          Paste a call transcript to automatically generate a summary, action
          items, and sentiment analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Paste your call transcript here..."
          className="min-h-[200px]"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          disabled={loading}
        />
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={handleSummarize} disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Summarize
        </Button>
        {result && (
          <div className="w-full space-y-4 rounded-lg border bg-card p-4 text-sm">
            <div>
              <h3 className="font-semibold">Summary</h3>
              <p className="text-muted-foreground">{result.summary}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold">Action Items</h3>
              <p className="text-muted-foreground">{result.actionItems}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold">Sentiment</h3>
              <p className="text-muted-foreground">{result.sentiment}</p>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
