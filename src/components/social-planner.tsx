'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateSocialPost, type GenerateSocialPostOutput } from '@/ai/flows/generate-social-post';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from './ui/separator';

const formSchema = z.object({
  topic: z.string().min(10, 'Please provide a detailed topic for the post.'),
  platform: z.enum(['Twitter', 'Facebook', 'LinkedIn']),
  tone: z.enum(['Professional', 'Casual', 'Witty', 'Enthusiastic']),
});

export function SocialPlanner() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateSocialPostOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      platform: 'Twitter',
      tone: 'Professional',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const post = await generateSocialPost(values);
      setResult(post);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating post',
        description: 'An unexpected error occurred. Please try again.',
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Social Media Post Planner</CardTitle>
        <CardDescription>
          Generate engaging social media posts for various platforms using AI.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Topic</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Announcing our new summer collection and a 20% discount..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                 <FormField
                    control={form.control}
                    name="platform"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Platform</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a platform" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Twitter">Twitter</SelectItem>
                                <SelectItem value="Facebook">Facebook</SelectItem>
                                <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="tone"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Tone of Voice</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a tone" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Professional">Professional</SelectItem>
                                <SelectItem value="Casual">Casual</SelectItem>
                                <SelectItem value="Witty">Witty</SelectItem>
                                <SelectItem value="Enthusiastic">Enthusiastic</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
            </div>
           
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Post
            </Button>
            {result && (
              <div className="w-full space-y-4 rounded-lg border bg-card p-4 text-sm">
                 <div>
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold">Generated Post</h3>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(result.postContent)}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="text-muted-foreground whitespace-pre-wrap">{result.postContent}</p>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold">Suggested Hashtags</h3>
                    <div className="flex items-center gap-2">
                        <p className="text-muted-foreground">{result.hashtags}</p>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(result.hashtags)}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
