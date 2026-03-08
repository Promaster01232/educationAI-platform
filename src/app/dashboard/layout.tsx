import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, SidebarInset, SidebarHeader } from "@/components/ui/sidebar";
import { BookOpen, HelpCircle, FileText, GraduationCap, LayoutDashboard, BrainCircuit, PenTool, Lightbulb, Search } from "lucide-react";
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
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r shadow-sm">
          <SidebarHeader className="p-4 flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-headline text-lg">P</div>
            <span className="font-headline font-bold text-xl text-primary">Pathshala AI</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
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
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
            <SidebarTrigger />
            <div className="ml-auto flex items-center gap-4">
              <div className="relative hidden md:flex items-center">
                <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search books, concepts..."
                  className="h-9 w-64 rounded-md border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center font-bold text-xs">JD</div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}