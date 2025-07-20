import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VoucherGenerator } from "@/components/voucher-generator"
import { CallSummarizer } from "@/components/call-summarizer"
import { SocialPlanner } from "@/components/social-planner"
import { EmailGenerator } from "@/components/email-generator"

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-3xl font-bold tracking-tight">AI Tools</h1>
      <Tabs defaultValue="email-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-4">
          <TabsTrigger value="email-generator">Email Generator</TabsTrigger>
          <TabsTrigger value="voucher-generator">Voucher Generator</TabsTrigger>
          <TabsTrigger value="call-summarizer">Call Summarizer</TabsTrigger>
          <TabsTrigger value="social-planner">Social Planner</TabsTrigger>
        </TabsList>
        <TabsContent value="email-generator" className="mt-6">
          <EmailGenerator />
        </TabsContent>
        <TabsContent value="voucher-generator" className="mt-6">
          <VoucherGenerator />
        </TabsContent>
        <TabsContent value="call-summarizer" className="mt-6">
          <CallSummarizer />
        </TabsContent>
        <TabsContent value="social-planner" className="mt-6">
          <SocialPlanner />
        </TabsContent>
      </Tabs>
    </div>
  )
}
