import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VoucherGenerator } from "@/components/voucher-generator"
import { CallSummarizer } from "@/components/call-summarizer"

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-3xl font-bold tracking-tight">AI Tools</h1>
      <Tabs defaultValue="voucher-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="voucher-generator">Voucher Generator</TabsTrigger>
          <TabsTrigger value="call-summarizer">Call Summarizer</TabsTrigger>
        </TabsList>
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
