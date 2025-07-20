'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCallScript, type GenerateCallScriptOutput } from '@/ai/flows/generate-call-script';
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
} from "@/components/ui/select";
import { Separator } from './ui/separator';
import { supabase } from '@/lib/supabase/client';
import { type Service } from '@/lib/data';
import { Textarea } from './ui/textarea';

const formSchema = z.object({
  serviceId: z.string().min(1, 'Please select a service to promote.'),
  businessName: z.string().min(2, 'Please enter your business name.'),
  brandVoice: z.enum(['Professional and Authoritative', 'Friendly and Approachable', 'Enthusiastic and Energetic', 'Calm and Reassuring']),
  keySellingPoints: z.string().min(10, 'Please list at least one key selling point.'),
  targetCustomer: z.string().min(10, 'Please describe your target customer.'),
});

export function ScriptGenerator() {
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [result, setResult] = useState<GenerateCallScriptOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchServices() {
      const { data, error } = await supabase.from('services').select('*');
      if (error) {
        toast({ variant: 'destructive', title: 'Error fetching services', description: error.message });
      } else if (data) {
        setServices(data);
      }
    }
    fetchServices();
  }, [toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceId: '',
      businessName: '',
      brandVoice: 'Friendly and Approachable',
      keySellingPoints: '',
      targetCustomer: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    const selectedService = services.find(s => s.id === values.serviceId);
    if (!selectedService) {
        toast({ variant: 'destructive', title: 'Invalid service selected' });
        setLoading(false);
        return;
    }

    try {
      const script = await generateCallScript({
        service: {
            name: selectedService.name,
            description: selectedService.description,
            price: selectedService.price,
        },
        businessName: values.businessName,
        brandVoice: values.brandVoice,
        keySellingPoints: values.keySellingPoints,
        targetCustomer: values.targetCustomer,
      });
      setResult(script);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating script',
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
        <CardTitle>Sales Call Script Generator</CardTitle>
        <CardDescription>
          Create a professional sales script to pitch your services and capture leads.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                    control={form.control}
                    name="serviceId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Service to Pitch</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={services.length === 0}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {services.map(service => (
                                    <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Business Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., accordDIRECTORY Solutions" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
             <FormField
                control={form.control}
                name="brandVoice"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Brand Voice</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Professional and Authoritative">Professional & Authoritative</SelectItem>
                            <SelectItem value="Friendly and Approachable">Friendly & Approachable</SelectItem>
                            <SelectItem value="Enthusiastic and Energetic">Enthusiastic & Energetic</SelectItem>
                            <SelectItem value="Calm and Reassuring">Calm & Reassuring</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <FormField
              control={form.control}
              name="keySellingPoints"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Key Selling Points</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Saves 10 hours per week, 30% cheaper than competitors, 24/7 support" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetCustomer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Customer</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Small business owners in the retail industry" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Script
            </Button>
            {result && (
              <div className="w-full space-y-4 rounded-lg border bg-card p-4">
                 <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{result.scriptTitle}</h3>
                    <Button variant="ghost" size="icon" onClick={() => handleCopy(result.scriptContent)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
                <Separator />
                <div 
                    className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ __html: result.scriptContent }} 
                />
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
