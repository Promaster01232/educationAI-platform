
"use client";

import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarTrigger, 
  SidebarInset, 
  SidebarHeader,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton
} from "@/components/ui/sidebar";
import { 
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger 
} from "@/components/ui/collapsible";
import { 
  BookOpen, 
  HelpCircle, 
  GraduationCap, 
  LayoutDashboard, 
  BrainCircuit, 
  PenTool, 
  Lightbulb, 
  Search, 
  Bell, 
  ChevronRight, 
  Home, 
  Rss, 
  Star, 
  Camera, 
  FileText, 
  Briefcase, 
  StickyNote, 
  Calendar, 
  Languages, 
  Users, 
  UserCheck, 
  Crown, 
  User,
  Settings
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navGroups = [
  {
    label: "Main",
    items: [
      { title: "Home", icon: Home, url: "/" },
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
      { title: "Latest Updates", icon: Rss, url: "/dashboard/updates" },
      { title: "Recommended Study", icon: Star, url: "/dashboard/recommended" },
    ]
  },
  {
    label: "📚 Study Material",
    items: [
      {
        title: "Books & Notes",
        icon: BookOpen,
        children: [
          { title: "Class 1–5 Books", url: "/dashboard/library?cat=school-primary" },
          { title: "Class 6–8 Books", url: "/dashboard/library?cat=school-middle" },
          { title: "Class 9–10 Books", url: "/dashboard/library?cat=school-secondary" },
          { title: "Class 11–12 Books", url: "/dashboard/library?cat=school-senior" },
          { title: "PDF Library", url: "/dashboard/library?type=pdf" },
        ]
      }
    ]
  },
  {
    label: "🧠 AI Study Tools",
    items: [
      {
        title: "AI Assistants",
        icon: BrainCircuit,
        children: [
          { title: "AI Doubt Solver", url: "/dashboard/doubt-solver" },
          { title: "AI Homework Helper", url: "/dashboard/homework-helper" },
          { title: "AI Math Solver", url: "/dashboard/math-solver" },
          { title: "AI Essay Writer", url: "/dashboard/essay-writer" },
          { title: "AI Coding Helper", url: "/dashboard/coding-helper" },
        ]
      },
      {
        title: "AI Visual Solver",
        icon: Camera,
        children: [
          { title: "Photo se Question", url: "/dashboard/doubt-solver?mode=scan" },
          { title: "Diagram Explanation", url: "/dashboard/concept-explainer?mode=diagram" },
        ]
      }
    ]
  },
  {
    label: "📝 Practice & Tests",
    items: [
      {
        title: "Tests",
        icon: FileText,
        children: [
          { title: "Chapter Wise Quiz", url: "/dashboard/quiz-generator" },
          { title: "Mock Tests", url: "/dashboard/exam-prep" },
          { title: "Previous Year Questions", url: "/dashboard/exam-prep?tab=pyq" },
          { title: "Daily Practice (DPQ)", url: "/dashboard/exam-prep?tab=dpq" },
        ]
      }
    ]
  },
  {
    label: "💼 Job Preparation",
    items: [
      {
        title: "Competitive Exams",
        icon: Briefcase,
        children: [
          { title: "SSC", url: "/dashboard/exam-prep?exam=ssc" },
          { title: "Railway", url: "/dashboard/exam-prep?exam=railway" },
          { title: "Banking", url: "/dashboard/exam-prep?exam=banking" },
          { title: "UPSC", url: "/dashboard/exam-prep?exam=upsc" },
          { title: "Police", url: "/dashboard/exam-prep?exam=police" },
        ]
      }
    ]
  },
  {
    label: "Other Tools",
    items: [
      { title: "Smart Notes", icon: StickyNote, url: "/dashboard/smart-notes" },
      { title: "Study Planner", icon: Calendar, url: "/dashboard/planner" },
      { title: "Language Tools", icon: Languages, url: "/dashboard/language-tools" },
      { title: "Community", icon: Users, url: "/dashboard/community" },
    ]
  },
  {
    label: "Account",
    items: [
      { title: "Teacher Section", icon: UserCheck, url: "/dashboard/teacher" },
      { title: "Premium Courses", icon: Crown, url: "/dashboard/premium" },
      { title: "My Profile", icon: User, url: "/dashboard/profile" },
      { title: "Settings", icon: Settings, url: "/dashboard/settings" },
    ]
  }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r border-white/5 shadow-2xl" collapsible="icon">
          <SidebarHeader className="p-4 flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-headline text-lg shrink-0">P</div>
            <span className="font-headline font-bold text-xl text-primary group-data-[collapsible=icon]:hidden">Pathshala AI</span>
          </SidebarHeader>
          <SidebarContent className="px-2">
            {navGroups.map((group, idx) => (
              <SidebarGroup key={idx}>
                <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-[10px] uppercase tracking-widest text-muted-foreground/50">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      item.children ? (
                        <Collapsible key={item.title} asChild className="group/collapsible">
                          <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                              <SidebarMenuButton tooltip={item.title}>
                                <item.icon className="h-4 w-4" />
                                <span>{item.title}</span>
                                <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub>
                                {item.children.map((subItem) => (
                                  <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuSubButton asChild isActive={pathname === subItem.url}>
                                      <Link href={subItem.url}>{subItem.title}</Link>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                ))}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </SidebarMenuItem>
                        </Collapsible>
                      ) : (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild tooltip={item.title} isActive={pathname === item.url}>
                            <Link href={item.url} className="flex items-center gap-3">
                              <item.icon className="h-4 w-4" />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-background">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-white/5 bg-background/80 px-6 backdrop-blur-md">
            <SidebarTrigger />
            <div className="flex-1 max-w-xl mx-auto hidden md:flex items-center relative">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search Class 10 Maths, UPSC PYQs, AI Doubts..."
                className="h-10 w-full rounded-full border border-white/10 bg-muted/30 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="ml-auto flex items-center gap-4">
              <button className="h-10 w-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full border-2 border-background"></span>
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
