"use client";

import { useState, useEffect } from "react";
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
  SidebarMenuSubButton,
  SidebarFooter
} from "@/components/ui/sidebar";
import { 
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger 
} from "@/components/ui/collapsible";
import { 
  BookOpen, 
  Brain, 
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
  Award,
  ClipboardList,
  MessageSquare,
  HelpCircle,
  Target,
  Zap,
  Sparkles,
  SearchCode,
  Globe,
  FileText
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";

const navGroups = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
    ]
  },
  {
    label: "📚 Study Material",
    items: [
      {
        title: "Library & Books",
        icon: Book,
        children: [
          { title: "Class 1–5 Books", url: "/dashboard/library?cat=class-1-5" },
          { title: "Class 6–8 Books", url: "/dashboard/library?cat=class-6-8" },
          { title: "Class 9–10 Books", url: "/dashboard/library?cat=class-9-10" },
          { title: "Class 11–12 Books", url: "/dashboard/library?cat=class-11-12" },
          { title: "NCERT Books", url: "/dashboard/library?cat=ncert" },
          { title: "PDF Library", url: "/dashboard/library" },
          { title: "Chapter Wise Study", url: "/dashboard/library?mode=chapter" },
          { title: "Important Questions", url: "/dashboard/library?mode=important" },
        ]
      }
    ]
  },
  {
    label: "🤖 AI Study Tools",
    items: [
      {
        title: "AI Learning Tools",
        icon: Brain,
        children: [
          { title: "AI Doubt Solver", url: "/dashboard/doubt-solver" },
          { title: "AI Homework Helper", url: "/dashboard/doubt-solver?mode=homework" },
          { title: "AI Topic Explainer", url: "/dashboard/concept-explainer" },
          { title: "AI Concept Simplifier", url: "/dashboard/concept-explainer?mode=simplify" },
          { title: "AI Example Generator", url: "/dashboard/concept-explainer?mode=examples" },
          { title: "AI Diagram Generator", url: "/dashboard/concept-explainer?mode=diagram" },
        ]
      },
      {
        title: "AI Problem Solver",
        icon: Calculator,
        children: [
          { title: "AI Math Solver", url: "/dashboard/doubt-solver?cat=math" },
          { title: "AI Physics Solver", url: "/dashboard/doubt-solver?cat=physics" },
          { title: "AI Chemistry Solver", url: "/dashboard/doubt-solver?cat=chemistry" },
          { title: "AI Biology Solver", url: "/dashboard/doubt-solver?cat=biology" },
          { title: "AI Statistics Solver", url: "/dashboard/doubt-solver?cat=stats" },
        ]
      },
      {
        title: "AI Vision (Scanner)",
        icon: Camera,
        children: [
          { title: "Photo se Question Solve", url: "/dashboard/doubt-solver?mode=scan" },
          { title: "AI Question Detection", url: "/dashboard/doubt-solver?mode=detect" },
          { title: "Handwriting Reader", url: "/dashboard/doubt-solver?mode=handwriting" },
          { title: "Diagram Scanner", url: "/dashboard/doubt-solver?mode=diagram-scan" },
        ]
      },
      {
        title: "AI Writing Tools",
        icon: PenTool,
        children: [
          { title: "AI Essay Writer", url: "/dashboard/writing?tool=essay" },
          { title: "AI Paragraph Writer", url: "/dashboard/writing?tool=paragraph" },
          { title: "AI Story Writer", url: "/dashboard/writing?tool=story" },
          { title: "AI Summary Maker", url: "/dashboard/writing?tool=summary" },
          { title: "AI Grammar Checker", url: "/dashboard/writing?tool=grammar" },
        ]
      },
      {
        title: "AI Voice Tools",
        icon: Mic,
        children: [
          { title: "AI Voice Tutor", url: "/dashboard/voice?mode=tutor" },
          { title: "AI Voice Q&A", url: "/dashboard/voice?mode=qa" },
          { title: "AI Text-to-Speech", url: "/dashboard/voice?mode=tts" },
          { title: "AI Speech-to-Text", url: "/dashboard/voice?mode=stt" },
        ]
      }
    ]
  },
  {
    label: "📊 Analysis & Planning",
    items: [
      {
        title: "AI Analysis",
        icon: LineChart,
        children: [
          { title: "AI Weak Topic Finder", url: "/dashboard/analysis?tab=weak" },
          { title: "AI Performance Analysis", url: "/dashboard/analysis?tab=perf" },
          { title: "AI Progress Tracker", url: "/dashboard/analysis?tab=progress" },
          { title: "AI Smart Recommendation", url: "/dashboard/analysis?tab=rec" },
        ]
      },
      {
        title: "Practice & Tests",
        icon: ClipboardList,
        children: [
          { title: "Chapter Wise Quiz", url: "/dashboard/quiz-generator?mode=chapter" },
          { title: "Daily Practice Questions", url: "/dashboard/quiz-generator?mode=dpq" },
          { title: "Mock Tests", url: "/dashboard/quiz-generator?mode=mock" },
          { title: "Previous Year Questions", url: "/dashboard/quiz-generator?mode=pyq" },
          { title: "AI Mock Test Generator", url: "/dashboard/quiz-generator?mode=gen" },
          { title: "AI Important Q Predictor", url: "/dashboard/quiz-generator?mode=predict" },
        ]
      },
      {
        title: "Study Planning",
        icon: Calendar,
        children: [
          { title: "Daily Study Plan", url: "/dashboard/planner?mode=daily" },
          { title: "AI Exam Strategy", url: "/dashboard/planner?mode=strategy" },
          { title: "AI Revision Planner", url: "/dashboard/planner?mode=revision" },
          { title: "Exam Countdown", url: "/dashboard/planner?mode=countdown" },
        ]
      }
    ]
  },
  {
    label: "💼 Job & Career",
    items: [
      {
        title: "Job Preparation",
        icon: Briefcase,
        children: [
          { title: "SSC Preparation", url: "/dashboard/exam-prep?cat=ssc" },
          { title: "Railway Preparation", url: "/dashboard/exam-prep?cat=railway" },
          { title: "Banking Preparation", url: "/dashboard/exam-prep?cat=banking" },
          { title: "UPSC Preparation", url: "/dashboard/exam-prep?cat=upsc" },
          { title: "Police Exam", url: "/dashboard/exam-prep?cat=police" },
          { title: "Other Competitive Exams", url: "/dashboard/exam-prep?cat=other" },
        ]
      },
      {
        title: "AI Career Tools",
        icon: Target,
        children: [
          { title: "AI Career Advisor", url: "/dashboard/career?mode=advisor" },
          { title: "AI Resume Builder", url: "/dashboard/career?mode=resume" },
          { title: "AI Interview Practice", url: "/dashboard/career?mode=interview" },
          { title: "AI Skill Suggestion", url: "/dashboard/career?mode=skills" },
        ]
      },
      {
        title: "Language Tools",
        icon: Globe,
        children: [
          { title: "Hindi ↔ English", url: "/dashboard/language?mode=hi-en" },
          { title: "Vocabulary Builder", url: "/dashboard/language?mode=vocab" },
          { title: "Pronunciation Coach", url: "/dashboard/language?mode=coach" },
          { title: "AI Translator", url: "/dashboard/language?mode=translator" },
        ]
      }
    ]
  },
  {
    label: "👥 Community & Teachers",
    items: [
      {
        title: "Community",
        icon: Users,
        children: [
          { title: "Discussion Forum", url: "/dashboard/community?tab=forum" },
          { title: "Ask Doubt", url: "/dashboard/community?tab=ask" },
          { title: "Group Study", url: "/dashboard/community?tab=groups" },
        ]
      },
      {
        title: "Teacher Section",
        icon: UserCheck,
        children: [
          { title: "Upload Notes", url: "/dashboard/teacher?action=upload" },
          { title: "Create Test", url: "/dashboard/teacher?action=test" },
          { title: "Student Progress", url: "/dashboard/teacher?action=progress" },
        ]
      }
    ]
  },
  {
    label: "Account & Premium",
    items: [
      {
        title: "Courses & Premium",
        icon: Crown,
        children: [
          { title: "Paid Courses", url: "/dashboard/premium?tab=courses" },
          { title: "Test Series", url: "/dashboard/premium?tab=series" },
          { title: "Certificates", url: "/dashboard/premium?tab=certs" },
        ]
      },
      { title: "My Account", icon: User, url: "/dashboard/settings" },
      { title: "Settings", icon: Settings, url: "/dashboard/settings?tab=general" },
    ]
  }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-[#0a0c10]" />;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#0a0c10]">
        <Sidebar className="border-r border-white/5 bg-[#0d1117]/80 backdrop-blur-xl" collapsible="icon">
          <SidebarHeader className="p-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-lg shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">P</div>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-headline font-bold text-sm text-white leading-none">Pathshala AI</span>
                <span className="text-[9px] text-primary font-bold uppercase tracking-widest mt-0.5">Education 2.0</span>
              </div>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="px-2 scrollbar-hide py-2">
            {navGroups.map((group, idx) => (
              <SidebarGroup key={idx} className="mb-2">
                <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-[9px] uppercase tracking-widest text-muted-foreground/50 font-bold mb-2 px-2">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {group.items.map((item) => (
                      item.children ? (
                        <Collapsible key={item.title} asChild className="group/collapsible">
                          <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                              <SidebarMenuButton 
                                tooltip={item.title}
                                className="h-9 rounded-lg hover:bg-white/5 data-[state=open]:bg-white/5 transition-all"
                              >
                                <item.icon className="h-4 w-4 text-muted-foreground group-hover/collapsible:text-primary transition-colors" />
                                <span className="text-xs font-medium">{item.title}</span>
                                <ChevronRight className="ml-auto h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 text-muted-foreground/30" />
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub className="ml-3 border-l border-white/5 mt-0.5 gap-0.5">
                                {item.children.map((subItem) => (
                                  <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuSubButton 
                                      asChild 
                                      isActive={pathname === subItem.url}
                                      className="h-8 rounded-md hover:bg-white/5 px-3 text-[11px] font-medium text-muted-foreground data-[active=true]:text-primary data-[active=true]:bg-primary/10 transition-all"
                                    >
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
                          <SidebarMenuButton 
                            asChild 
                            tooltip={item.title} 
                            isActive={pathname === item.url}
                            className="h-9 rounded-lg hover:bg-white/5 data-[active=true]:bg-primary/10 data-[active=true]:text-primary transition-all"
                          >
                            <Link href={item.url} className="flex items-center gap-2.5 w-full">
                              <item.icon className="h-4 w-4" />
                              <span className="text-xs font-medium">{item.title}</span>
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

          <SidebarFooter className="p-3 border-t border-white/5">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-3 rounded-xl border border-white/5 group-data-[collapsible=icon]:hidden">
              <p className="text-[9px] font-bold text-primary uppercase tracking-tighter mb-1">Weekly Goal</p>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold text-white">85% Mastery</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] rounded-full shadow-[0_0_8px_rgba(var(--primary),0.5)]"></div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-[#0a0c10]">
          <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-white/5 bg-[#0a0c10]/80 px-4 md:px-6 backdrop-blur-md">
            <SidebarTrigger className="text-muted-foreground hover:text-white transition-colors" />
            <div className="flex-1 max-w-xl mx-auto hidden md:flex items-center relative">
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-muted-foreground/50" />
              <input
                type="search"
                placeholder="Search AI Tools, Books, or Mock Tests..."
                className="h-9 w-full rounded-lg border border-white/5 bg-white/5 pl-10 pr-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/40 shadow-inner"
              />
            </div>
            <div className="ml-auto flex items-center gap-2.5">
              <button className="h-9 w-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/5 transition-all relative">
                <Bell size={18} />
                <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 bg-primary rounded-full border border-[#0a0c10]"></span>
              </button>
              <div className="h-8 w-8 rounded-lg border border-primary/20 overflow-hidden cursor-pointer hover:border-primary/50 transition-colors">
                <img src="https://picsum.photos/seed/user/32/32" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
