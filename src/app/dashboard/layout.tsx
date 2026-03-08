import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, SidebarInset, SidebarHeader } from "@/components/ui/sidebar";
import { BookOpen, HelpCircle, GraduationCap, LayoutDashboard, BrainCircuit, PenTool, Lightbulb, Search, Bell, Settings } from "lucide-react";
import Link from "next/link";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
  { title: "Study Library", icon: BookOpen, url: "/dashboard/library" },
  { title: "AI Doubt Solver", icon: HelpCircle, url: "/dashboard/doubt-solver" },
  { title: "AI Quiz Generator", icon: BrainCircuit, url: "/dashboard/quiz-generator" },
  { title: "AI Concept Explainer", icon: Lightbulb, url: "/dashboard/concept-explainer" },
  { title: "Smart Notes", icon: PenTool, url: "/dashboard/smart-notes" },
  { title: "Exam Prep", icon: GraduationCap, url: "/dashboard/exam-prep" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r border-white/5 shadow-2xl" collapsible="icon">
          <SidebarHeader className="p-4 flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-headline text-lg shrink-0">P</div>
            <span className="font-headline font-bold text-xl text-primary group-data-[collapsible=icon]:hidden">Pathshala AI</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-background">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-white/5 bg-background/80 px-6 backdrop-blur-md">
            <SidebarTrigger />
            <div className="flex-1 max-w-xl mx-auto hidden md:flex items-center relative">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search concepts, books, doubts..."
                className="h-10 w-full rounded-full border border-white/10 bg-muted/30 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="ml-auto flex items-center gap-4">
              <button className="h-10 w-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors">
                <Bell size={20} />
              </button>
              <div className="h-8 w-8 rounded-full border-2 border-primary overflow-hidden">
                <img src="https://picsum.photos/seed/user/32/32" alt="Avatar" />
              </div>
            </div>
          </header>
          <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
