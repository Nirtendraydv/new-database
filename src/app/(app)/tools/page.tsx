import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
        <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-3">
          <TabsTrigger value="script-generator">Call Script Generator</TabsTrigger>
          <TabsTrigger value="email-generator">Email Generator</TabsTrigger>
          <TabsTrigger value="social-planner">Social Planner</TabsTrigger>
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
      </Tabs>
    </div>
  )
}
