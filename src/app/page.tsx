import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  BrainCircuit, 
  GraduationCap, 
  ArrowRight, 
  Lightbulb, 
  PenTool, 
  Menu,
  Calculator,
  Mic,
  Camera,
  Briefcase,
  Languages,
  LineChart,
  Target,
  ClipboardList,
  Search,
  ChevronRight
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  const menuGroups = [
    {
      label: "📚 Study Material",
      items: [
        { name: "Class 1–5 Books", href: "/dashboard/library?cat=class-1-5" },
        { name: "Class 6–8 Books", href: "/dashboard/library?cat=class-6-8" },
        { name: "Class 9–12 Books", href: "/dashboard/library?cat=class-9-12" },
        { name: "NCERT Books", href: "/dashboard/library?cat=ncert" },
        { name: "Revision Notes", href: "/dashboard/smart-notes" },
      ]
    },
    {
      label: "🤖 AI Study Tools",
      items: [
        { name: "AI Doubt Solver", href: "/dashboard/doubt-solver" },
        { name: "AI Topic Explainer", href: "/dashboard/concept-explainer" },
        { name: "AI Problem Solver", href: "/dashboard/doubt-solver?cat=math" },
        { name: "AI Writing Tools", href: "/dashboard/writing" },
        { name: "AI Voice Tutor", href: "/dashboard/voice" },
        { name: "AI Question Scanner", href: "/dashboard/doubt-solver?mode=scan" },
      ]
    },
    {
      label: "💼 Job Preparation",
      items: [
        { name: "SSC Preparation", href: "/dashboard/exam-prep?cat=ssc" },
        { name: "Banking Prep", href: "/dashboard/exam-prep?cat=banking" },
        { name: "UPSC / Civil", href: "/dashboard/exam-prep?cat=upsc" },
        { name: "Railway Exams", href: "/dashboard/exam-prep?cat=railway" },
      ]
    },
    {
      label: "📊 Analysis & Planning",
      items: [
        { name: "AI Study Planner", href: "/dashboard/planner" },
        { name: "Mock Test Analysis", href: "/dashboard/analysis" },
        { name: "Career Advisor", href: "/dashboard/career" },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-20 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-headline text-xl">P</div>
          <span className="font-headline font-bold text-2xl text-primary tracking-tight">Pathshala AI</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/library">
            Library
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/exam-prep">
            Exams
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/concept-explainer">
            AI Tools
          </Link>
          <Button asChild variant="default" size="sm">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </nav>

        {/* Mobile Navigation (Complete AI Menu) */}
        <div className="ml-auto md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[400px] p-0 flex flex-col">
              <SheetHeader className="p-6 border-b">
                <SheetTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-headline text-sm">P</div>
                  Pathshala AI Menu
                </SheetTitle>
              </SheetHeader>
              <ScrollArea className="flex-1">
                <div className="p-6 space-y-8 pb-20">
                  {menuGroups.map((group) => (
                    <div key={group.label} className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 px-2">
                        {group.label}
                      </h3>
                      <div className="grid gap-1">
                        {group.items.map((item) => (
                          <Link 
                            key={item.name} 
                            href={item.href}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-primary/5 transition-all group"
                          >
                            <span className="text-sm font-medium group-hover:text-primary">{item.name}</span>
                            <ChevronRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-primary" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button asChild className="w-full h-12 rounded-full font-bold shadow-lg shadow-primary/20">
                      <Link href="/dashboard">Go to Dashboard</Link>
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(21,110,204,0.1),transparent)] pointer-events-none" />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                <div className="space-y-4">
                  <div className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground border border-accent/20">
                    Revolutionizing Education with AI
                  </div>
                  <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl xl:text-7xl/none max-w-2xl leading-[1.1]">
                    Your Digital Guru for <span className="text-primary">Success.</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                    Access Class 1-12 NCERT books, Competitive Exam resources, and an AI that solves doubts, generates quizzes, and explains concepts 24/7.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="h-14 px-8 text-lg font-bold rounded-full">
                    <Link href="/dashboard">Start Learning Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold rounded-full border-2" asChild>
                    <Link href="/dashboard/library">Explore Library</Link>
                  </Button>
                </div>
              </div>
              <div className="relative group animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] blur-3xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative bg-white p-8 rounded-[2rem] shadow-2xl border border-primary/10">
                  <div className="space-y-6">
                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-center gap-4">
                      <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center text-white">
                        <BrainCircuit size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold">AI Doubt Solver</h3>
                        <p className="text-sm text-muted-foreground">Step-by-step solutions instantly</p>
                      </div>
                    </div>
                    <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20 flex items-center gap-4">
                      <div className="h-12 w-12 bg-accent rounded-xl flex items-center justify-center text-accent-foreground">
                        <PenTool size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold">Smart Notes</h3>
                        <p className="text-sm text-muted-foreground">Auto-summarize long chapters</p>
                      </div>
                    </div>
                    <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 flex items-center gap-4">
                      <div className="h-12 w-12 bg-blue-500 rounded-xl flex items-center justify-center text-white">
                        <GraduationCap size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold">Mock Tests</h3>
                        <p className="text-sm text-muted-foreground">Real-time rank system</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 border-t bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-5xl">Everything you need to <span className="text-primary">Excel.</span></h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Pathshala AI brings all your study tools into one intelligent ecosystem.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard 
                icon={<BookOpen className="text-primary" />}
                title="Study Library"
                description="Books for Class 1-12, SSC, UPSC, and Banking exams in one place."
              />
              <FeatureCard 
                icon={<BrainCircuit className="text-primary" />}
                title="AI Doubt Solver"
                description="Upload photos of your homework questions and get instant AI solutions."
              />
              <FeatureCard 
                icon={<Lightbulb className="text-primary" />}
                title="AI Concept Explainer"
                description="Deep dive into complex topics with simple language and examples."
              />
              <FeatureCard 
                icon={<PenTool className="text-primary" />}
                title="Smart Notes"
                description="Convert long chapters into short, structured revision notes automatically."
              />
              <FeatureCard 
                icon={<GraduationCap className="text-primary" />}
                title="Mock Tests"
                description="Customizable quizzes and full-length mock tests with rank analysis."
              />
              <FeatureCard 
                icon={<ArrowRight className="text-primary" />}
                title="Career Guidance"
                description="AI-powered roadmap for your dream job and preparation strategy."
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-muted-foreground">© 2024 Pathshala AI. Empowering the future of Bharat.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">Terms of Service</Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">Privacy</Link>
        </nav>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-8 rounded-[2rem] bg-white border border-transparent hover:border-primary/20 hover:shadow-xl transition-all duration-300">
      <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-headline font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
