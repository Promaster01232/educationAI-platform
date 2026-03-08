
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
  BrainCircuit, 
  PenTool, 
  LayoutDashboard, 
  Search, 
  Bell, 
  ChevronRight, 
  Home, 
  Calculator,
  LineChart,
  Calendar,
  Mic,
  Camera,
  Briefcase,
  Languages,
  GraduationCap,
  Settings,
  User,
  Star,
  Crown,
  UserCheck,
  Users,
  Book,
  FileText,
  Smartphone,
  Globe,
  Award,
  ClipboardList,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  Zap,
  Target
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navGroups = [
  {
    label: "Main",
    items: [
      { title: "Home", icon: Home, url: "/" },
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
    ]
  },
  {
    label: "📚 Study Material",
    items: [
      {
        title: "School Books",
        icon: Book,
        children: [
          { title: "Class 1–5 Books", url: "/dashboard/library?cat=class-1-5" },
          { title: "Class 6–8 Books", url: "/dashboard/library?cat=class-6-8" },
          { title: "Class 9–10 Books", url: "/dashboard/library?cat=class-9-10" },
          { title: "Class 11–12 Books", url: "/dashboard/library?cat=class-11-12" },
        ]
      },
      { title: "Study Notes", icon: FileText, url: "/dashboard/smart-notes" },
      { title: "PDF Library", icon: BookOpen, url: "/dashboard/library" },
    ]
  },
  {
    label: "🧠 AI Study Tools",
    items: [
      {
        title: "AI Learning",
        icon: BrainCircuit,
        children: [
          { title: "AI Topic Explainer", url: "/dashboard/concept-explainer" },
          { title: "AI Concept Simplifier", url: "/dashboard/concept-explainer?mode=simplify" },
          { title: "AI Example Generator", url: "/dashboard/concept-explainer?mode=examples" },
          { title: "AI Diagram Generator", url: "/dashboard/concept-explainer?mode=diagram" },
        ]
      },
      {
        title: "AI Writing",
        icon: PenTool,
        children: [
          { title: "AI Essay Writer", url: "/dashboard/writing?tool=essay" },
          { title: "AI Paragraph Writer", url: "/dashboard/writing?tool=paragraph" },
          { title: "AI Story Writer", url: "/dashboard/writing?tool=story" },
          { title: "AI Grammar Checker", url: "/dashboard/writing?tool=grammar" },
          { title: "AI Summary Maker", url: "/dashboard/writing?tool=summary" },
        ]
      },
      {
        title: "AI Problem Solver",
        icon: Calculator,
        children: [
          { title: "AI Math Solver", url: "/dashboard/doubt-solver?cat=math" },
          { title: "AI Physics Solver", url: "/dashboard/doubt-solver?cat=physics" },
          { title: "AI Chemistry Solver", url: "/dashboard/doubt-solver?cat=chemistry" },
          { title: "AI Statistics Solver", url: "/dashboard/doubt-solver?cat=stats" },
        ]
      },
      {
        title: "AI Voice Tools",
        icon: Mic,
        children: [
          { title: "AI Voice Tutor", url: "/dashboard/voice?mode=tutor" },
          { title: "AI Voice Explanation", url: "/dashboard/voice?mode=explain" },
          { title: "AI Text-to-Speech", url: "/dashboard/voice?mode=tts" },
          { title: "AI Speech-to-Text", url: "/dashboard/voice?mode=stt" },
        ]
      },
      {
        title: "AI Image/Vision",
        icon: Camera,
        children: [
          { title: "AI Question Scanner", url: "/dashboard/doubt-solver?mode=scan" },
          { title: "AI Handwriting Reader", url: "/dashboard/doubt-solver?mode=handwriting" },
          { title: "AI Diagram Scanner", url: "/dashboard/doubt-solver?mode=diagram" },
        ]
      }
    ]
  },
  {
    label: "📊 Analysis & Planning",
    items: [
      {
        title: "AI Study Analysis",
        icon: LineChart,
        children: [
          { title: "AI Weak Topic Finder", url: "/dashboard/analysis?tab=weak-topics" },
          { title: "AI Performance Analysis", url: "/dashboard/analysis?tab=performance" },
          { title: "AI Smart Recommendation", url: "/dashboard/analysis?tab=rec" },
          { title: "AI Progress Tracker", url: "/dashboard/analysis?tab=tracker" },
        ]
      },
      {
        title: "AI Planning",
        icon: Calendar,
        children: [
          { title: "AI Study Planner", url: "/dashboard/planner?mode=study" },
          { title: "AI Exam Strategy", url: "/dashboard/planner?mode=exam" },
          { title: "AI Revision Planner", url: "/dashboard/planner?mode=revision" },
        ]
      }
    ]
  },
  {
    label: "💼 Career & Exams",
    items: [
      {
        title: "AI Career Tools",
        icon: Briefcase,
        children: [
          { title: "AI Career Advisor", url: "/dashboard/career?mode=advisor" },
          { title: "AI Resume Builder", url: "/dashboard/career?mode=resume" },
          { title: "AI Interview Practice", url: "/dashboard/career?mode=interview" },
          { title: "AI Skill Suggestion", url: "/dashboard/career?mode=skills" },
        ]
      },
      {
        title: "AI Language Tools",
        icon: Languages,
        children: [
          { title: "AI Translator", url: "/dashboard/language-tools?mode=translator" },
          { title: "AI Pronunciation Coach", url: "/dashboard/language-tools?mode=coach" },
          { title: "AI Vocabulary Builder", url: "/dashboard/language-tools?mode=vocab" },
        ]
      },
      {
        title: "AI Exam Master",
        icon: GraduationCap,
        children: [
          { title: "Mock Test Generator", url: "/dashboard/quiz-generator?mode=mock" },
          { title: "Paper Generator", url: "/dashboard/quiz-generator?mode=paper" },
          { title: "Question Predictor", url: "/dashboard/quiz-generator?mode=predict" },
        ]
      }
    ]
  },
  {
    label: "👥 Community & Teachers",
    items: [
      { title: "Discussion Forum", icon: MessageSquare, url: "/dashboard/community?tab=forum" },
      { title: "Ask Doubt", icon: HelpCircle, url: "/dashboard/doubt-solver" },
      { title: "Group Study", icon: Users, url: "/dashboard/community?tab=groups" },
      { title: "Teacher Section", icon: UserCheck, url: "/dashboard/teacher" },
    ]
  },
  {
    label: "Account",
    items: [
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
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-headline text-lg shrink-0 shadow-lg shadow-primary/20">P</div>
            <span className="font-headline font-bold text-xl text-primary group-data-[collapsible=icon]:hidden">Pathshala AI</span>
          </SidebarHeader>
          <SidebarContent className="px-2 scrollbar-hide">
            {navGroups.map((group, idx) => (
              <SidebarGroup key={idx}>
                <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-[10px] uppercase tracking-widest text-muted-foreground/50 font-bold mb-1">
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
                placeholder="Search AI Tools, Class 10 PDF, SSC Notes..."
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
