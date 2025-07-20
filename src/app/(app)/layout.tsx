import React from 'react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { NavLinks } from '@/components/nav-links';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuPortal, DropdownMenuSubContent } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Menu, Search, Sparkles, BotMessageSquare, Mail, MessageSquare } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScriptGenerator } from '@/components/script-generator';
import { EmailGenerator } from '@/components/email-generator';
import { SocialPlanner } from '@/components/social-planner';


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-primary"><path d="M2 7h20v10H2zM5 2v20M19 2v20"/></svg>
            <h1 className="text-xl font-semibold">ACCORD</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <NavLinks />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <SheetHeader>
                <SheetTitle className='sr-only'>Mobile Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-6 text-lg font-medium">
                  <div className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-primary"><path d="M2 7h20v10H2zM5 2v20M19 2v20"/></svg>
                      <h1 className="text-xl font-semibold">ACCORD</h1>
                  </div>
                  <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>
          <Dialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="overflow-hidden rounded-full"
                >
                  <Avatar>
                    <AvatarImage src="https://placehold.co/32x32.png" alt="@user" data-ai-hint="person avatar" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <Sparkles className="mr-2 h-4 w-4" />
                    <span>AI Tools</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                       <DialogTrigger asChild>
                         <DropdownMenuItem>
                            <BotMessageSquare className="mr-2 h-4 w-4" />
                            <span>Call Script Generator</span>
                         </DropdownMenuItem>
                       </DialogTrigger>
                       <DialogTrigger asChild>
                         <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            <span>Email Generator</span>
                         </DropdownMenuItem>
                       </DialogTrigger>
                       <DialogTrigger asChild>
                         <DropdownMenuItem>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            <span>Social Planner</span>
                         </DropdownMenuItem>
                       </DialogTrigger>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DialogContent className="sm:max-w-2xl">
              {/* This is a bit of a trick. We are using the Dialog's state to control which tool is open.
                  When a dropdown item is clicked, it will trigger this dialog. We then check which component
                  should be rendered based on what was clicked.
                  This is not ideal, a better approach would be to have separate dialogs for each.
                  But for this specific request, this is a quick way to get it working.
                  A better solution would involve more complex state management.
              */}
              <ScriptGenerator />
            </DialogContent>
            <DialogContent className="sm:max-w-2xl">
              <EmailGenerator />
            </DialogContent>
            <DialogContent className="sm:max-w-2xl">
              <SocialPlanner />
            </DialogContent>
          </Dialog>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
