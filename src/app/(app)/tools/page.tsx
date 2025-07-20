import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VoucherGenerator } from "@/components/voucher-generator"
import { CallSummarizer } from "@/components/call-summarizer"
import { SocialPlanner } from "@/components/social-planner"
import { EmailGenerator } from "@/components/email-generator"
import { ScriptGenerator } from "@/components/script-generator"

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">AI Tools</h1>
        <p className="text-muted-foreground">A suite of powerful AI tools to help you manage and grow your business.</p>
      </div>
      <Tabs defaultValue="script-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-5">
          <TabsTrigger value="script-generator">Call Script Generator</TabsTrigger>
          <TabsTrigger value="email-generator">Email Generator</TabsTrigger>
          <TabsTrigger value="social-planner">Social Planner</TabsTrigger>
          <TabsTrigger value="voucher-generator">Voucher Generator</TabsTrigger>
          <TabsTrigger value="call-summarizer">Call Summarizer</TabsTrigger>
        </TabsList>
        <TabsContent value="script-generator" className="mt-6">
            <ScriptGenerator />
        </TabsContent>
        <TabsContent value="email-generator" className="mt-6">
          <EmailGenerator />
        </TabsContent>
         <TabsContent value="social-planner" className="mt-6">
          <SocialPlanner />
        </TabsContent>
        <TabsContent value="voucher-generator" className="mt-6">
          <VoucherGenerator />
        </TabsContent>
        <TabsContent value="call-summarizer" className="mt-6">
          <CallSummarizer />
        </TabsContent>
      </Tabs>
    </div>
  )
}
