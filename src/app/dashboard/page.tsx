
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  TrendingUp,
  Brain,
  Star,
  Zap,
  ArrowUpRight,
  PenTool,
  Mic,
  Camera,
  Briefcase,
  Languages,
  LineChart,
  Calculator,
  Target,
  GraduationCap,
  Crown,
  MessageSquare,
  Calendar
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar";
import Link from "next/link";
import { useUser } from "@/firebase";

export default function DashboardPage() {
  const { user } = useUser();
  
  // Dynamically retrieve the name entered at signup or from Google
  const userName = user?.displayName || user?.email?.split('@')[0] || "Student";

  return (
    <div className="space-y-6 lg:space-y-8 animate-page-in">
      {/* Premium Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-br from-primary/15 via-background to-accent/10 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary/20 transition-all duration-700" />
        <div className="space-y-3 md:space-y-4 relative z-10">
          <div className="flex items-center gap-2 text-primary font-bold text-[10px] md:text-xs tracking-widest uppercase">
            <Crown className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500 animate-bounce" /> Pathshala Pro Student
          </div>
          <h1 className="text-2xl md:text-4xl font-headline font-bold text-slate-900 tracking-tight leading-tight">Namaste, {userName}!</h1>
          <p className="text-muted-foreground max-w-lg text-sm md:text-lg leading-relaxed">
            Your personalized AI Roadmap is ready. You're mastering <strong>Calculus</strong> faster than 85% of your peers.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button className="rounded-full px-5 h-10 text-xs md:text-sm font-bold bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all hover-lift active:scale-95" asChild>
              <Link href="/dashboard/doubt-solver" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" /> Chat to AI
              </Link>
            </Button>
            <Button className="rounded-full px-5 h-10 text-xs md:text-sm font-bold shadow-lg shadow-primary/20 transition-all hover-lift active:scale-95">Resume Last Session</Button>
            <Button variant="outline" className="rounded-full px-5 h-10 text-xs md:text-sm border-slate-200 hover:bg-slate-50 transition-all hover-lift active:scale-95">View Weak Topics</Button>
          </div>
        </div>
      </section>

      {/* AI Startup Hub Categories */}
      <section className="space-y-4 md:space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg md:text-2xl font-headline font-bold">AI Startup Hub</h2>
          <Link href="/dashboard/doubt-solver" className="text-xs text-primary font-bold flex items-center gap-1 hover:underline group tap-scale">
            Explore AI Features <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          <ToolCategoryCard icon={<Brain />} title="AI Learning" color="text-primary" url="/dashboard/concept-explainer" />
          <ToolCategoryCard icon={<PenTool />} title="AI Writing" color="text-purple-400" url="/dashboard/writing" />
          <ToolCategoryCard icon={<Calculator />} title="AI Solver" color="text-orange-400" url="/dashboard/doubt-solver" />
          <ToolCategoryCard icon={<Mic />} title="AI Voice" color="text-rose-400" url="/dashboard/voice" />
          <ToolCategoryCard icon={<Camera />} title="AI Vision" color="text-cyan-400" url="/dashboard/doubt-solver?mode=scan" />
          <ToolCategoryCard icon={<Briefcase />} title="AI Career" color="text-emerald-400" url="/dashboard/career" />
          <ToolCategoryCard icon={<Languages />} title="AI Language" color="text-blue-400" url="/dashboard/language?mode=hi-en" />
          <ToolCategoryCard icon={<LineChart />} title="AI Analysis" color="text-teal-400" url="/dashboard/analysis" />
          <ToolCategoryCard icon={<GraduationCap />} title="AI Exams" color="text-exam-prep" url="/dashboard/exam-prep" />
          <ToolCategoryCard icon={<Calendar />} title="AI Planner" color="text-amber-400" url="/dashboard/planner" />
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          {/* AI Recommended Study */}
          <section className="space-y-4">
            <h2 className="text-lg md:text-xl font-headline font-bold flex items-center gap-2">
              <Star className="h-4 w-4 md:h-5 md:w-5 text-accent fill-accent/20 animate-[spin_10s_linear_infinite]" /> AI Recommended Study
            </h2>
            <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
              <RecommendationCard 
                title="Advanced Trigonometry" 
                desc="Master SOH CAH TOA with AI visual diagrams."
                subject="Mathematics" 
                type="Deep Dive"
                icon={<Calculator className="text-orange-400" />}
              />
              <RecommendationCard 
                title="The Industrial Revolution" 
                desc="Generate a comparison between UK and India."
                subject="World History" 
                type="Essay Draft"
                icon={<PenTool className="text-purple-400" />}
              />
            </div>
          </section>

          {/* Learning Velocity Section */}
          <section className="space-y-4">
            <h2 className="text-lg md:text-xl font-headline font-bold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-primary" /> Learning Velocity
            </h2>
            <Card className="glass-card border-slate-100 bg-white/40 p-6 md:p-8 rounded-2xl md:rounded-[2rem] hover-lift">
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-2xl md:text-4xl font-bold">18.4 <span className="text-xs md:text-sm font-normal text-muted-foreground">hrs</span></p>
                    <p className="text-xs md:text-sm text-muted-foreground">Study time this week (Up 12%)</p>
                  </div>
                  <div className="flex gap-1.5 md:gap-2 h-20 md:h-24 items-end">
                    {[30, 45, 60, 25, 80, 55, 90].map((h, i) => (
                      <div 
                        key={i} 
                        className="w-3 md:w-4 bg-primary/20 rounded-t-sm hover:bg-primary transition-all duration-500 cursor-pointer animate-in fade-in slide-in-from-bottom-full" 
                        style={{ height: `${h}%`, animationDelay: `${i * 100}ms` }} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </section>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6 md:space-y-8">
          <Card className="glass-card border-primary/10 bg-primary/[0.02] rounded-2xl md:rounded-[2rem] overflow-hidden hover-lift">
            <CardHeader className="p-5 md:p-6 pb-0 md:pb-0">
              <CardTitle className="text-base md:text-lg">Recent AI Doubt</CardTitle>
            </CardHeader>
            <CardContent className="p-5 md:p-6 space-y-4">
              <div className="p-3 md:p-4 bg-white/80 rounded-xl border border-slate-100 text-[11px] md:text-xs italic text-muted-foreground leading-relaxed shadow-sm">
                "Explain the Heisenberg Uncertainty Principle like I'm 10..."
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 md:h-8 md:w-8 ring-1 md:ring-2 ring-primary/20 rounded-full overflow-hidden">
                  <img src="https://picsum.photos/seed/ai-bot/32/32" alt="AI Bot" />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-bold text-primary uppercase tracking-tighter">AI Tutor Response</p>
                  <p className="text-[11px] md:text-xs font-medium text-slate-700">Imagine trying to take a picture of a bee that never stops...</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-[11px] text-primary font-bold h-9 transition-all hover:bg-primary/5 tap-scale" asChild>
                <Link href="/dashboard/doubt-solver" className="flex items-center justify-center gap-1">
                  Continue Conversation <ChevronRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ToolCategoryCard({ icon, title, color, url }: { icon: React.ReactNode, title: string, color: string, url: string }) {
  return (
    <Link href={url} className="tap-scale">
      <Card className="glass-card border-transparent bg-white/60 hover:bg-white transition-all group cursor-pointer border-none shadow-sm h-full hover-lift">
        <CardContent className="p-3 md:p-4 flex flex-col items-center justify-center gap-2 md:gap-3 text-center">
          <div className={`h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-slate-50 flex items-center justify-center text-xl md:text-2xl ${color} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-inner`}>
            {icon}
          </div>
          <p className="text-[10px] md:text-xs font-bold tracking-tight text-slate-600 group-hover:text-primary transition-colors">{title}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

function RecommendationCard({ title, desc, subject, type, icon }: any) {
  return (
    <div className="p-4 md:p-6 rounded-2xl md:rounded-[2rem] bg-white border border-slate-100 hover:border-primary/30 transition-all group cursor-pointer shadow-sm relative overflow-hidden flex flex-col h-full hover-lift">
      <div className="absolute top-0 right-0 p-3 md:p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-all group-hover:rotate-12 group-hover:scale-150">
        {icon}
      </div>
      <div className="h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl bg-slate-50 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-all shadow-inner">
        {icon}
      </div>
      <h4 className="text-xs md:text-sm font-bold leading-tight mb-1 text-slate-800">{title}</h4>
      <p className="text-[10px] md:text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{desc}</p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
           <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{subject}</span>
           <Badge variant="outline" className="text-[8px] px-1.5 h-3.5 border-slate-100 bg-slate-50/50 w-fit mt-1 group-hover:bg-primary/10 group-hover:text-primary transition-colors">{type}</Badge>
        </div>
        <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
          <ArrowUpRight size={12} />
        </div>
      </div>
    </div>
  );
}
