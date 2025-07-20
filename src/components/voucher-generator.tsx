'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateVoucher, type GenerateVoucherOutput } from '@/ai/flows/generate-voucher';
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
import { Loader2, Ticket, Copy } from 'lucide-react';

const formSchema = z.object({
  businessName: z.string().min(2, 'Business name is required.'),
  productOrService: z.string().min(2, 'Product or service is required.'),
  discountPercentage: z.coerce.number().min(1).max(100),
  termsAndConditions: z.string().min(10, 'Terms and conditions are required.'),
});

export function VoucherGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateVoucherOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessName: '',
      productOrService: '',
      discountPercentage: 10,
      termsAndConditions: 'This voucher is non-transferable and cannot be exchanged for cash.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const voucher = await generateVoucher(values);
      setResult(voucher);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating voucher',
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
        <CardTitle>Voucher Generator</CardTitle>
        <CardDescription>
          Create unique promotional vouchers for your business using AI.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., accordDIRECTORY" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="productOrService"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product/Service</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Premium Subscription" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="discountPercentage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discount Percentage</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="termsAndConditions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Terms & Conditions</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Voucher
            </Button>
            {result && (
              <div className="w-full rounded-lg border border-dashed border-primary bg-primary/10 p-6">
                <div className="flex items-center gap-4">
                    <Ticket className="h-8 w-8 text-primary" />
                    <div className="flex-1">
                        <p className="text-sm text-muted-foreground">Voucher Code</p>
                        <div className="flex items-center gap-2">
                            <p className="text-2xl font-bold font-mono text-primary">{result.voucherCode}</p>
                            <Button variant="ghost" size="icon" onClick={() => handleCopy(result.voucherCode)}>
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p>{result.voucherDescription}</p>
                </div>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
