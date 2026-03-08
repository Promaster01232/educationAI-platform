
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Brain, 
  PenTool, 
  LayoutDashboard, 
  Search, 
  Bell, 
  ChevronRight, 
  Calculator,
  LineChart,
  Calendar,
  Mic,
  Globe,
  Settings,
  User,
  Crown,
  ClipboardList,
  Target,
  LogOut,
  Moon,
  Sun,
  Check,
  Zap,
  GraduationCap
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, useUser, initiateSignOut } from "@/firebase";

const navGroups = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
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
          { title: "AI Topic Explainer", url: "/dashboard/concept-explainer" },
          { title: "Smart Notes", url: "/dashboard/smart-notes" },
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
          { title: "AI History Solver", url: "/dashboard/doubt-solver?cat=history" },
          { title: "AI Geography Solver", url: "/dashboard/doubt-solver?cat=geography" },
          { title: "AI Economics Solver", url: "/dashboard/doubt-solver?cat=economics" },
        ]
      },
      {
        title: "AI Writing Tools",
        icon: PenTool,
        children: [
          { title: "AI Essay Writer", url: "/dashboard/writing?tool=essay" },
          { title: "AI Summary Maker", url: "/dashboard/writing?tool=summary" },
          { title: "Grammar Checker", url: "/dashboard/writing?tool=grammar" },
        ]
      },
      {
        title: "AI Voice Tools",
        icon: Mic,
        children: [
          { title: "AI Voice Tutor", url: "/dashboard/voice?mode=tutor" },
          { title: "Text-to-Speech", url: "/dashboard/voice?mode=tts" },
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
          { title: "Weak Topic Finder", url: "/dashboard/analysis?tab=weak" },
          { title: "Progress Tracker", url: "/dashboard/analysis?tab=progress" },
        ]
      },
      {
        title: "Practice & Tests",
        icon: ClipboardList,
        children: [
          { title: "Daily Practice", url: "/dashboard/quiz-generator?mode=dpq" },
          { title: "AI Mock Tests", url: "/dashboard/quiz-generator?mode=mock" },
        ]
      },
      {
        title: "Study Planning",
        icon: Calendar,
        children: [
          { title: "Daily Study Plan", url: "/dashboard/planner?mode=daily" },
          { title: "Exam Strategy", url: "/dashboard/planner?mode=strategy" },
        ]
      }
    ]
  },
  {
    label: "💼 Job & Career",
    items: [
      {
        title: "AI Career Tools",
        icon: Target,
        children: [
          { title: "AI Career Advisor", url: "/dashboard/career?mode=advisor" },
          { title: "AI Resume Builder", url: "/dashboard/career?mode=resume" },
        ]
      }
    ]
  },
  {
    label: "Account & Premium",
    items: [
      {
        title: "Premium Hub",
        icon: Crown,
        children: [
          { title: "Pricing Plans", url: "/dashboard/premium" },
          { title: "Certificates", url: "/dashboard/premium?tab=certs" },
        ]
      },
      { title: "My Account", icon: User, url: "/dashboard/profile" },
      { title: "Settings", icon: Settings, url: "/dashboard/settings" },
    ]
  }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  useEffect(() => {
    if (mounted && !isUserLoading && !user) {
      router.push("/");
    }
  }, [user, isUserLoading, mounted, router]);

  const handleLogout = () => {
    initiateSignOut(auth).then(() => {
      router.push("/");
    });
  };

  const toggleTheme = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  if (!mounted || isUserLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="h-12 w-12 bg-primary rounded-xl animate-pulse flex items-center justify-center text-white font-headline text-xl shadow-lg shadow-primary/20">P</div>
        <p className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Initializing Dashboard...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background transition-colors duration-300">
        <Sidebar className="border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl" collapsible="icon">
          <SidebarHeader className="p-4">
            <Link href="/dashboard" className="flex items-center gap-3 group tap-scale">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-lg shadow-lg shadow-primary/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">P</div>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-headline font-bold text-sm text-foreground leading-none">Pathshala AI</span>
                <span className="text-[9px] text-primary font-bold uppercase tracking-widest mt-0.5">Education 2.0</span>
              </div>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="px-2 scrollbar-thin py-2">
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
                                className="h-9 rounded-lg hover:bg-sidebar-accent data-[state=open]:bg-sidebar-accent transition-all duration-200 text-sidebar-foreground hover:text-sidebar-accent-foreground"
                              >
                                <item.icon className="h-4 w-4 transition-colors group-hover/collapsible:text-primary" />
                                <span className="text-xs font-medium">{item.title}</span>
                                <ChevronRight className="ml-auto h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 text-muted-foreground/30" />
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="animate-in fade-in slide-in-from-top-1 duration-200">
                              <SidebarMenuSub className="ml-3 border-l border-sidebar-border mt-0.5 gap-0.5">
                                {item.children.map((subItem) => (
                                  <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuSubButton 
                                      asChild 
                                      isActive={pathname === subItem.url}
                                      className="h-8 rounded-md hover:bg-sidebar-accent px-3 text-[11px] font-medium text-sidebar-foreground/70 data-[active=true]:text-primary data-[active=true]:bg-primary/10 transition-all duration-200"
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
                            className="h-9 rounded-lg hover:bg-sidebar-accent data-[active=true]:bg-primary/10 data-[active=true]:text-primary transition-all duration-200 text-sidebar-foreground hover:text-sidebar-accent-foreground"
                          >
                            <Link href={item.url} className="flex items-center gap-2.5 w-full">
                              <item.icon className="h-4 w-4 transition-colors" />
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

          <SidebarFooter className="p-3 border-t border-sidebar-border">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 p-2 rounded-xl bg-sidebar-accent/50 hover:bg-sidebar-accent transition-all outline-none group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center shadow-inner text-left">
                  <div className="h-9 w-9 rounded-lg border border-primary/20 overflow-hidden shrink-0">
                    <img src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/36/36`} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col items-start min-w-0 group-data-[collapsible=icon]:hidden overflow-hidden">
                    <span className="text-xs font-bold text-sidebar-foreground truncate w-full">{user?.displayName || "Student"}</span>
                    <span className="text-[10px] text-muted-foreground truncate w-full">{user?.email}</span>
                  </div>
                  <ChevronRight className="ml-auto h-3 w-3 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-56 glass-card border-border p-1">
                <DropdownMenuLabel className="text-xs font-bold px-2 py-1.5 opacity-50 uppercase tracking-widest">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg hover:bg-accent transition-colors">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium">View Profile</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-accent transition-colors">
                    <Globe className="h-4 w-4 text-blue-400" />
                    <span className="text-xs font-medium">Language</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="glass-card border-border min-w-[140px]">
                    <DropdownMenuItem className="text-xs cursor-pointer hover:bg-accent">English</DropdownMenuItem>
                    <DropdownMenuItem className="text-xs cursor-pointer hover:bg-accent">Hindi (हिंदी)</DropdownMenuItem>
                    <DropdownMenuItem className="text-xs cursor-pointer hover:bg-accent">Bengali (বাংলা)</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-accent transition-colors">
                    <Sun className="h-4 w-4 text-amber-400 dark:hidden" />
                    <Moon className="h-4 w-4 text-indigo-400 hidden dark:block" />
                    <span className="text-xs font-medium">Appearance</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="glass-card border-border min-w-[140px]">
                    <DropdownMenuItem onClick={() => toggleTheme('light')} className="text-xs cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sun className="h-3 w-3" /> Light Mode
                      </div>
                      {theme === 'light' && <Check className="h-3 w-3 text-primary" />}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toggleTheme('dark')} className="text-xs cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Moon className="h-3 w-3" /> Dark Mode
                      </div>
                      {theme === 'dark' && <Check className="h-3 w-3 text-primary" />}
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings" className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg hover:bg-accent transition-colors">
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs font-medium">Settings</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleLogout} 
                  className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg text-destructive hover:bg-destructive/10 focus:text-destructive focus:bg-destructive/10 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-xs font-bold">Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-background">
          <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-border bg-background/80 px-4 md:px-6 backdrop-blur-md">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-all duration-200 tap-scale" />
            <div className="flex-1 max-w-xl mx-auto hidden md:flex items-center relative group">
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
              <input
                type="search"
                placeholder="Search AI Tools or Skills..."
                className="h-9 w-full rounded-lg border border-border bg-muted/30 pl-10 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/40 shadow-inner"
              />
            </div>
            <div className="ml-auto flex items-center gap-2.5">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="h-9 w-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 tap-scale relative group">
                    <Bell size={18} className="group-hover:rotate-12 transition-transform" />
                    <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 bg-primary rounded-full border border-background animate-pulse"></span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 glass-card border-border p-2">
                  <div className="p-2 flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Notifications</h3>
                    <Badge variant="outline" className="text-[9px] bg-primary/10 text-primary border-primary/20">3 New</Badge>
                  </div>
                  <DropdownMenuSeparator />
                  <div className="space-y-1 py-1 max-h-[350px] overflow-y-auto">
                    <DropdownMenuItem className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                      <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-lg bg-teal-400/10 flex items-center justify-center text-teal-400 shrink-0">
                          <LineChart size={16} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold">AI Analysis Ready</p>
                            <span className="text-[9px] text-muted-foreground">2m ago</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground leading-relaxed">Your weekly performance breakdown is now ready for review.</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                      <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <GraduationCap size={16} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold">Mock Test Available</p>
                            <span className="text-[9px] text-muted-foreground">1h ago</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground leading-relaxed">New 'SSC GD Constable' mock test added to your dashboard.</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                      <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-lg bg-amber-400/10 flex items-center justify-center text-amber-400 shrink-0">
                          <Zap size={16} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold">Study Streak!</p>
                            <span className="text-[9px] text-muted-foreground">3h ago</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground leading-relaxed">You've hit 12 days! Complete today's task to keep it up.</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="justify-center text-[10px] font-bold text-primary hover:bg-primary/10 h-9 rounded-lg cursor-pointer">
                    See All Notifications
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link href="/dashboard/profile" className="tap-scale">
                <div className="h-8 w-8 rounded-lg border border-primary/20 overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300">
                  <img src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/32/32`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </Link>
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden animate-page-in">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
