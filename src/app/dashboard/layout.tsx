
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
  Rss
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navGroups = [
  {
    label: "Main",
    items: [
      { title: "Home", icon: Home, url: "/" },
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
      { title: "Latest Updates", icon: Rss, url: "/dashboard?tab=updates" },
      { title: "Recommended Study", icon: Star, url: "/dashboard?tab=recommended" },
      { title: "Announcements", icon: Bell, url: "/dashboard?tab=announcements" },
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
          { title: "Notes", url: "/dashboard/smart-notes" },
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
          { title: "Step-by-Step Solution", url: "/dashboard/doubt-solver?mode=steps" },
          { title: "Handwriting Reader", url: "/dashboard/doubt-solver?mode=handwriting" },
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
          { title: "Text-to-Speech", url: "/dashboard/voice?mode=tts" },
          { title: "Speech-to-Text", url: "/dashboard/voice?mode=stt" },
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
          { title: "Daily Practice Qs", url: "/dashboard/quiz-generator?mode=dpq" },
          { title: "Mock Tests", url: "/dashboard/quiz-generator?mode=mock" },
          { title: "Previous Year Qs", url: "/dashboard/quiz-generator?mode=pyq" },
          { title: "AI Question Paper Gen", url: "/dashboard/quiz-generator?mode=paper" },
        ]
      },
      {
        title: "Study Planning",
        icon: Calendar,
        children: [
          { title: "Daily Study Plan", url: "/dashboard/planner?mode=daily" },
          { title: "AI Exam Strategy", url: "/dashboard/planner?mode=strategy" },
          { title: "Revision Planner", url: "/dashboard/planner?mode=revision" },
          { title: "Exam Countdown", url: "/dashboard/planner?mode=countdown" },
          { title: "Reminder", url: "/dashboard/planner?mode=reminder" },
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
          { title: "Skill Suggestion", url: "/dashboard/career?mode=skills" },
        ]
      },
      {
        title: "Language Tools",
        icon: Languages,
        children: [
          { title: "Hindi → English", url: "/dashboard/language?mode=hi-en" },
          { title: "English → Hindi", url: "/dashboard/language?mode=en-hi" },
          { title: "Grammar Checker", url: "/dashboard/language?mode=grammar" },
          { title: "Vocabulary Builder", url: "/dashboard/language?mode=vocab" },
          { title: "Pronunciation Coach", url: "/dashboard/language?mode=coach" },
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
          { title: "Ask Doubt", url: "/dashboard/doubt-solver" },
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
      {
        title: "My Account",
        icon: User,
        children: [
          { title: "My Profile", url: "/dashboard/profile" },
          { title: "My Progress", url: "/dashboard/profile?tab=progress" },
          { title: "Saved Notes", url: "/dashboard/profile?tab=saved" },
          { title: "Settings", url: "/dashboard/settings" },
        ]
      }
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
