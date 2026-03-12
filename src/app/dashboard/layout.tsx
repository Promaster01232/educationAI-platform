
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
  ChevronRight, 
  Calculator,
  LineChart,
  Calendar,
  Mic,
  Settings,
  User,
  Crown,
  LogOut,
  Moon,
  Sun,
  Check,
  GraduationCap,
  ShieldCheck,
  Briefcase
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, useUser, initiateSignOut, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { doc, serverTimestamp } from "firebase/firestore";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      { title: "AI Analysis", icon: LineChart, url: "/dashboard/analysis" },
      { title: "Practice & Tests", icon: GraduationCap, url: "/dashboard/exam-prep" },
      { title: "Study Planning", icon: Calendar, url: "/dashboard/planner" },
    ]
  },
  {
    label: "💼 Job & Career",
    items: [
      { title: "AI Career Tools", icon: Briefcase, url: "/dashboard/career" },
    ]
  },
  {
    label: "Account & Premium",
    items: [
      { title: "Premium Hub", icon: Crown, url: "/dashboard/premium" },
      { title: "My Account", icon: User, url: "/dashboard/profile" },
      { title: "Settings", icon: Settings, url: "/dashboard/settings" },
    ]
  }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const isAdmin = user?.email === 'enterspaceindia@gmail.com';

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    if (mounted && !isUserLoading && !user) {
      router.push("/");
    }
    if (user && db && mounted) {
      const userRef = doc(db, "users", user.uid);
      setDocumentNonBlocking(userRef, {
        id: user.uid,
        email: user.email,
        name: user.displayName || user.email?.split('@')[0] || "Student",
        profileImageUrl: user.photoURL || "",
        role: isAdmin ? "admin" : "student",
        updatedAt: serverTimestamp(),
        status: "active",
        createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime).toISOString() : serverTimestamp(),
      }, { merge: true });
    }
  }, [user, isUserLoading, mounted, router, db, isAdmin]);

  const handleLogout = () => {
    initiateSignOut(auth).then(() => {
      router.replace("/");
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
      <div className="flex min-h-screen w-full bg-[#F8FAFC] dark:bg-background transition-colors duration-500">
        <Sidebar className="border-r border-sidebar-border bg-white dark:bg-sidebar/80 backdrop-blur-xl" collapsible="icon">
          <SidebarHeader className="p-4">
            <Link href="/dashboard" className="flex items-center gap-3 group tap-scale">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-lg shadow-lg shadow-primary/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">P</div>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-headline font-bold text-sm text-slate-900 dark:text-foreground leading-none">Pathshala AI</span>
                <span className="text-[9px] text-primary font-bold uppercase tracking-widest mt-0.5">Education 2.0</span>
              </div>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="px-2 scrollbar-thin py-2">
            {isAdmin && (
              <SidebarGroup className="mb-2">
                <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-[9px] uppercase tracking-widest text-red-500 font-bold mb-2 px-2">
                  Admin Control
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        asChild 
                        tooltip="User Management" 
                        isActive={pathname === "/dashboard/admin"}
                        className="h-9 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 data-[active=true]:bg-red-100 data-[active=true]:text-red-600 transition-all duration-200"
                      >
                        <Link href="/dashboard/admin" className="flex items-center gap-2.5 w-full">
                          <ShieldCheck className="h-4 w-4" />
                          <span className="text-xs font-bold">Admin Panel</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}

            {navGroups.map((group, idx) => (
              <SidebarGroup key={idx} className="mb-2">
                <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-[9px] uppercase tracking-widest text-slate-400 dark:text-muted-foreground/50 font-bold mb-2 px-2">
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
                                className="h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-sidebar-accent data-[state=open]:bg-slate-100 dark:data-[state=open]:bg-sidebar-accent transition-all duration-200 text-slate-600 dark:text-sidebar-foreground tap-scale"
                              >
                                <item.icon className="h-4 w-4 transition-colors group-hover/collapsible:text-primary" />
                                <span className="text-xs font-medium">{item.title}</span>
                                <ChevronRight className="ml-auto h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 text-slate-300" />
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="animate-in fade-in slide-in-from-top-1 duration-200">
                              <SidebarMenuSub className="ml-3 border-l border-slate-100 dark:border-sidebar-border mt-0.5 gap-0.5">
                                {item.children.map((subItem) => (
                                  <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuSubButton 
                                      asChild 
                                      isActive={pathname === subItem.url}
                                      className="h-8 rounded-md hover:bg-slate-50 dark:hover:bg-sidebar-accent px-3 text-[11px] font-medium text-slate-500 dark:text-sidebar-foreground/70 data-[active=true]:text-primary data-[active=true]:bg-primary/10 transition-all duration-200 tap-scale"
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
                            className="h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-sidebar-accent data-[active=true]:bg-primary/10 data-[active=true]:text-primary transition-all duration-200 text-slate-600 dark:text-sidebar-foreground tap-scale"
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

          <SidebarFooter className="p-3 border-t border-slate-100 dark:border-sidebar-border">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-sidebar-accent/50 hover:bg-slate-100 dark:hover:bg-sidebar-accent transition-all outline-none group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center shadow-inner text-left tap-scale">
                  <Avatar className="h-9 w-9 rounded-lg border border-primary/20 shrink-0">
                    <AvatarImage src={user?.photoURL || ""} />
                    <AvatarFallback className="bg-slate-200 text-slate-400">
                      <User size={18} />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start min-w-0 group-data-[collapsible=icon]:hidden overflow-hidden">
                    <span className="text-xs font-bold text-slate-900 dark:text-sidebar-foreground truncate w-full">{user?.displayName || "Student"}</span>
                    <span className="text-[10px] text-slate-400 truncate w-full">{user?.email}</span>
                  </div>
                  <ChevronRight className="ml-auto h-3 w-3 text-slate-300 group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-56 glass-card border-border p-1">
                <DropdownMenuLabel className="text-xs font-bold px-2 py-1.5 opacity-50 uppercase tracking-widest">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-accent transition-colors">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium">View Profile</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-accent transition-colors">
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
                  <Link href="/dashboard/settings" className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-accent transition-colors">
                    <Settings className="h-4 w-4 text-slate-400" />
                    <span className="text-xs font-medium">Settings</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleLogout} 
                  className="flex items-center gap-2 px-2 py-2 cursor-pointer rounded-lg text-destructive hover:bg-destructive/5 focus:text-destructive focus:bg-destructive/5 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-xs font-bold">Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-[#F8FAFC] dark:bg-background">
          <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-slate-100 dark:border-border bg-white/80 dark:bg-background/80 px-4 md:px-6 backdrop-blur-md">
            <SidebarTrigger className="text-slate-400 hover:text-slate-900 dark:hover:text-foreground transition-all duration-200 tap-scale" />
            <div className="flex-1 max-w-xl mx-auto hidden md:flex items-center relative group">
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-slate-300 group-focus-within:text-primary transition-colors" />
              <input
                type="search"
                placeholder="Search AI Tools or Skills..."
                className="h-9 w-full rounded-lg border border-slate-100 dark:border-border bg-slate-50 dark:bg-muted/30 pl-10 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-300 dark:placeholder:text-muted-foreground/40 shadow-inner"
              />
            </div>
            <div className="ml-auto flex items-center gap-2.5">
              <Link href="/dashboard/profile" className="tap-scale">
                <Avatar className="h-8 w-8 rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300">
                  <AvatarImage src={user?.photoURL || ""} />
                  <AvatarFallback className="bg-slate-100 text-slate-400">
                    <User size={16} />
                  </AvatarFallback>
                </Avatar>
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
