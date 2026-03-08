
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  ChevronRight, 
  Clock, 
  TrendingUp,
  BrainCircuit,
  Star,
  Zap,
  Play,
  ArrowUpRight,
  PenTool,
  Mic,
  Camera,
  Briefcase,
  Languages,
  LineChart,
  Calculator,
  Target,
  Rss,
  Bell,
  MessageSquare,
  GraduationCap
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Premium Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 bg-gradient-to-br from-primary/15 via-background to-accent/10 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary/20 transition-all duration-700" />
        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
            <Crown className="h-4 w-4 text-yellow-500 fill-yellow-500" /> Pathshala Pro Student
          </div>
          <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Namaste, Student!</h1>
          <p className="text-muted-foreground max-w-lg text-lg leading-relaxed">
            Your personalized AI Roadmap is ready. You're currently mastering <strong>Calculus</strong> faster than 85% of your peers.
          </p>
          <div className="flex gap-4 pt-2">
            <Button className="rounded-full px-6 h-12 font-bold shadow-lg shadow-primary/20">Resume Last Session</Button>
            <Button variant="outline" className="rounded-full px-6 h-12 border-white/10 hover:bg-white/5">View Weak Topics</Button>
          </div>
        </div>
        <div className="flex flex-col gap-4 relative z-10">
          <div className="flex items-center gap-6 bg-background/40 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 shadow-xl">
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Daily Streak</p>
              <p className="text-3xl font-bold text-primary">12</p>
            </div>
            <div className="h-12 w-[1px] bg-white/10"></div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">AI Rank</p>
              <p className="text-3xl font-bold text-accent">#1,248</p>
            </div>
            <div className="h-12 w-[1px] bg-white/10"></div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Skill Score</p>
              <p className="text-3xl font-bold text-teal-400">842</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tool Categories Hub - Startup Level Hub */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-headline font-bold">AI Startup Hub</h2>
          <Link href="/dashboard/all-tools" className="text-sm text-primary flex items-center gap-1 hover:underline">
            Explore 100+ AI Features <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <ToolCategoryCard icon={<BrainCircuit />} title="AI Learning" color="text-primary" url="/dashboard/concept-explainer" />
          <ToolCategoryCard icon={<PenTool />} title="AI Writing" color="text-purple-400" url="/dashboard/writing" />
          <ToolCategoryCard icon={<Calculator />} title="AI Solver" color="text-orange-400" url="/dashboard/doubt-solver" />
          <ToolCategoryCard icon={<Mic />} title="AI Voice" color="text-rose-400" url="/dashboard/voice" />
          <ToolCategoryCard icon={<Camera />} title="AI Vision" color="text-cyan-400" url="/dashboard/doubt-solver?mode=scan" />
          <ToolCategoryCard icon={<Briefcase />} title="AI Career" color="text-emerald-400" url="/dashboard/career" />
          <ToolCategoryCard icon={<Languages />} title="AI Language" color="text-blue-400" url="/dashboard/language-tools" />
          <ToolCategoryCard icon={<LineChart />} title="AI Analysis" color="text-teal-400" url="/dashboard/analysis" />
          <ToolCategoryCard icon={<GraduationCap />} title="AI Exams" color="text-indigo-400" url="/dashboard/quiz-generator" />
          <ToolCategoryCard icon={<Target />} title="AI Strategy" color="text-amber-400" url="/dashboard/planner" />
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recommended & Feed */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-headline font-bold flex items-center gap-2">
                <Star className="h-5 w-5 text-accent fill-accent/20" /> AI Recommended Study
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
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

          {/* Latest Updates Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-headline font-bold flex items-center gap-2">
                <Rss className="h-5 w-5 text-primary" /> Latest Updates
              </h2>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
            </div>
            <div className="space-y-3">
              {[
                { title: "New Mock Test released for SSC GD Constable", time: "2 hours ago", type: "Exam" },
                { title: "AI Math Solver now supports complex Calculus 2 problems", time: "5 hours ago", type: "Feature" },
                { title: "Weekly Leaderboard winners announced", time: "Yesterday", type: "Community" }
              ].map((update, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {update.type === "Exam" ? <GraduationCap size={18} /> : update.type === "Feature" ? <Zap size={18} /> : <MessageSquare size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{update.title}</p>
                    <p className="text-[10px] text-muted-foreground">{update.time} • {update.type}</p>
                  </div>
                  <ChevronRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" /> Learning Velocity
            </h2>
            <Card className="glass-card border-white/5 bg-background/20 p-8 rounded-[2rem]">
              <div className="space-y-6">
                <div className="flex items-end justify-between">
                  <div className="space-y-1">
                    <p className="text-4xl font-bold">18.4 <span className="text-sm font-normal text-muted-foreground">hrs</span></p>
                    <p className="text-sm text-muted-foreground">Study time this week (Up 12%)</p>
                  </div>
                  <div className="flex gap-2 h-24 items-end">
                    {[30, 45, 60, 25, 80, 55, 90].map((h, i) => (
                      <div key={i} className="w-4 bg-primary/20 rounded-t-sm hover:bg-primary transition-all cursor-pointer" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-bold">Weak Subject</p>
                    <p className="font-bold text-rose-400">Physics - Thermodynamics</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-bold">Next Goal</p>
                    <p className="font-bold text-emerald-400">SSC Mock Test #14</p>
                  </div>
                </div>
              </div>
            </Card>
          </section>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <Card className="glass-card border-primary/20 bg-primary/5 rounded-[2rem] overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg">Recent AI Doubt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-background/50 rounded-2xl border border-white/5 text-xs italic text-muted-foreground">
                "Explain the Heisenberg Uncertainty Principle like I'm 10..."
              </div>
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                  <AvatarImage src="https://picsum.photos/seed/ai-bot/32/32" />
                </Avatar>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-primary">AI TUTOR RESPONSE</p>
                  <p className="text-xs font-medium">Imagine trying to take a picture of a bee that never stops...</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-xs text-primary h-8" asChild>
                <Link href="/dashboard/doubt-solver">Continue Conversation <ChevronRight className="ml-1 h-3 w-3" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-accent/20 bg-accent/5 rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="text-lg">Global Leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Siddharth M.", points: "9.2k", rank: 1, avatar: "https://picsum.photos/seed/s1/32/32" },
                { name: "Priya V.", points: "8.8k", rank: 2, avatar: "https://picsum.photos/seed/s2/32/32" },
                { name: "You", points: "8.4k", rank: 3, avatar: "https://picsum.photos/seed/user/32/32", active: true },
              ].map((user, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${user.active ? 'bg-primary/20 ring-1 ring-primary/50' : 'hover:bg-white/5'}`}>
                  <span className={`w-4 text-xs font-bold text-center ${i === 0 ? 'text-yellow-500' : 'text-muted-foreground'}`}>{user.rank}</span>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xs font-bold">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground">{user.points} XP</p>
                  </div>
                  {user.active && <TrendingUp className="h-3 w-3 text-emerald-400" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ToolCategoryCard({ icon, title, color, url }: { icon: React.ReactNode, title: string, color: string, url: string }) {
  return (
    <Link href={url}>
      <Card className="glass-card border-white/5 bg-background/40 hover:bg-white/5 transition-all group cursor-pointer border-none shadow-md">
        <CardContent className="p-4 flex flex-col items-center justify-center gap-3">
          <div className={`h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl ${color} group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
          <p className="text-xs font-bold tracking-tight">{title}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

function RecommendationCard({ title, desc, subject, type, icon }: any) {
  return (
    <div className="p-6 rounded-[2rem] bg-card border border-white/5 hover:border-primary/40 transition-all group cursor-pointer shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        {icon}
      </div>
      <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
        {icon}
      </div>
      <h4 className="text-sm font-bold leading-tight mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{desc}</p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
           <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{subject}</span>
           <Badge variant="outline" className="text-[8px] px-1.5 h-4 border-white/10 w-fit mt-1">{type}</Badge>
        </div>
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
          <ArrowUpRight size={14} />
        </div>
      </div>
    </div>
  );
}

function Crown(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11.5 15.5 17 11 22.5 15.5 20 21H3L0.5 15.5 6 11L11.5 15.5Z" />
      <path d="M11.5 3V11" />
      <path d="M11.5 11 6 6" />
      <path d="M11.5 11 17 6" />
    </svg>
  );
}
