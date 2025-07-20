'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generatePromoEmail, type GeneratePromoEmailOutput } from '@/ai/flows/generate-promo-email';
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
import { Loader2, Send } from 'lucide-react';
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
  serviceId: z.string().min(1, 'Please select a service.'),
  emailStyle: z.enum(['Standard', 'Modern Minimalist', 'Bold and Graphic', 'Personal Letter']),
  targetAudience: z.string().min(3, 'Please describe the target audience.'),
  specialOffer: z.string().optional(),
});

export function EmailGenerator() {
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [result, setResult] = useState<GeneratePromoEmailOutput | null>(null);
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
      emailStyle: 'Modern Minimalist',
      targetAudience: 'Existing customers',
      specialOffer: '',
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
      const email = await generatePromoEmail({
        service: {
            name: selectedService.name,
            description: selectedService.description,
            price: selectedService.price,
            category: selectedService.category,
        },
        targetAudience: values.targetAudience,
        specialOffer: values.specialOffer,
        emailStyle: values.emailStyle,
      });
      setResult(email);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating email',
        description: 'An unexpected error occurred. Please try again.',
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const handleSendEmail = () => {
    // This is a simulation. In a real app, you would integrate an email sending service.
    toast({
        title: "Email Sent!",
        description: "Your promotional email has been successfully sent (simulated)."
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Promotional Email Generator</CardTitle>
        <CardDescription>
          Create an attractive marketing email for a specific service and style.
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
                        <FormLabel>Service to Promote</FormLabel>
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
                    name="emailStyle"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Email Style</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a style" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Standard">Standard</SelectItem>
                                <SelectItem value="Modern Minimalist">Modern Minimalist</SelectItem>
                                <SelectItem value="Bold and Graphic">Bold & Graphic</SelectItem>
                                <SelectItem value="Personal Letter">Personal Letter</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="targetAudience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Audience</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., New subscribers, past clients" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="specialOffer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Special Offer (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 20% off for the first 10 customers" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
           
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Email
            </Button>
            {result && (
              <div className="w-full space-y-4 rounded-lg border bg-card p-4">
                 <div>
                    <h3 className="font-semibold text-lg">Generated Email Preview</h3>
                </div>
                <Separator />
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Subject</p>
                    <p className="font-semibold">{result.subject}</p>
                </div>
                <div className='space-y-2'>
                    <p className="text-sm font-medium text-muted-foreground">Body</p>
                    <div 
                        className="prose-sm max-w-none dark:prose-invert rounded-md border bg-background p-4"
                        dangerouslySetInnerHTML={{ __html: result.body }} 
                    />
                </div>
                <Separator />
                <Button onClick={handleSendEmail}>
                    <Send className="mr-2 h-4 w-4" />
                    Send Email
                </Button>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
