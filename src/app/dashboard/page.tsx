"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  MessageSquare, 
  Mic, 
  Scan, 
  ChevronRight, 
  Users, 
  Clock, 
  TrendingUp,
  BrainCircuit,
  Star,
  MoreHorizontal
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Info */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-white">Dashboard</h1>
          <p className="text-muted-foreground">Track your progress and AI interactions</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1 border-primary/20 bg-primary/5 text-primary">
            Student ID: SP3584
          </Badge>
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <Avatar key={i} className="border-2 border-background w-8 h-8">
                <AvatarImage src={`https://picsum.photos/seed/${i + 10}/32/32`} />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold border-2 border-background">
              +12
            </div>
          </div>
        </div>
      </section>

      {/* AI Interaction Hub */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-muted-foreground">AI Interaction Hub</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InteractionCard 
            icon={<MessageSquare className="text-teal-400" />}
            title="Type a Doubt"
            description="Type a text to solve a doubt"
            color="bg-teal-500/10 border-teal-500/20"
          />
          <InteractionCard 
            icon={<Mic className="text-amber-400" />}
            title="Speak a Doubt"
            description="Speak AI doubt solver"
            color="bg-amber-500/10 border-amber-500/20"
          />
          <InteractionCard 
            icon={<Scan className="text-rose-400" />}
            title="Scan a Problem"
            description="Scan image for solution"
            color="bg-rose-500/10 border-rose-500/20"
          />
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Multimodal AI Tutor Chat */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-medium text-muted-foreground">Multimodal AI Tutor Chat</h2>
          <Card className="glass-card h-[400px] flex flex-col overflow-hidden">
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-6">
              <div className="flex gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://picsum.photos/seed/44/32/32" />
                </Avatar>
                <div className="space-y-2 max-w-[80%]">
                  <div className="rounded-2xl bg-muted/50 p-3 text-sm">
                    Can you explain this geometry problem? I uploaded the image.
                  </div>
                  <img 
                    src="https://picsum.photos/seed/geo/400/200" 
                    className="rounded-xl border border-white/10" 
                    alt="Problem" 
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <div className="space-y-2 max-w-[80%]">
                  <div className="rounded-2xl bg-primary/20 border border-primary/20 p-3 text-sm text-primary-foreground">
                    Sure! Based on the image, we can use the Pythagorean theorem. In triangle ABC, since angle B is 90°, AC² = AB² + BC².
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" className="h-6 w-6 rounded-full bg-teal-500/20 text-teal-400">
                      <Mic size={12} />
                    </Button>
                    <span className="text-[10px] text-muted-foreground">AI Tutor is responding...</span>
                  </div>
                </div>
                <Avatar className="w-8 h-8 bg-primary">
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
            <div className="p-4 border-t bg-muted/20 flex gap-2">
              <div className="flex-1 bg-background/50 rounded-full px-4 py-2 border flex items-center gap-2">
                <input placeholder="Ask AI anything..." className="bg-transparent border-none outline-none text-sm w-full" />
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Scan size={16} />
                </Button>
              </div>
              <Button size="icon" className="rounded-full h-10 w-10">
                <Mic size={18} />
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar Components */}
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-muted-foreground">Recommendations</h2>
          <div className="space-y-3">
            <SideActionCard 
              icon={<Star className="text-teal-400" />}
              title="AI Recommended Today"
              subtitle="Practice Calculus"
              color="bg-teal-500/10 border-teal-500/20"
            />
            <SideActionCard 
              icon={<BookOpen className="text-indigo-400" />}
              title="My Classes"
              subtitle="Maths: Class 10"
              color="bg-indigo-500/10 border-indigo-500/20"
            />
            <SideActionCard 
              icon={<Users className="text-amber-400" />}
              title="Upcoming Battles"
              subtitle="Quiz starts at 6 PM"
              color="bg-amber-500/10 border-amber-500/20"
            />
          </div>

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center justify-between">
                Study Streak
                <TrendingUp size={14} className="text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 Days</div>
              <p className="text-xs text-muted-foreground">Keep it up! 3 more days for next badge.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">My Learning Metrics</CardTitle>
            <p className="text-xs text-muted-foreground">Skill Mastery Progress</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <MetricProgress label="Algebra" value={81} color="bg-indigo-500" />
            <MetricProgress label="Physics" value={72} color="bg-amber-500" />
            <MetricProgress label="English" value={78} color="bg-teal-500" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Study Time Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Algebra</span>
              <span className="text-indigo-400 font-bold">6h 12m</span>
            </div>
            <Progress value={78} className="h-2 bg-muted" />
            <div className="flex justify-between items-center text-sm pt-4">
              <span className="text-muted-foreground">Physics</span>
              <span className="text-amber-400 font-bold">4h 45m</span>
            </div>
            <Progress value={55} className="h-2 bg-muted" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Community Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Doubt Buster Activity", count: "11 rounds", time: "2m ago" },
              { name: "Exam Prep Questions", count: "15 questions", time: "1h ago" },
              { name: "Dr. Ario Patel", role: "Mentor", time: "Online", badge: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={`https://picsum.photos/seed/${i + 50}/32/32`} />
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{item.name}</p>
                  <p className="text-[10px] text-muted-foreground">{item.count || item.role}</p>
                </div>
                <div className="text-[10px] text-muted-foreground text-right">
                  {item.badge ? <Badge className="bg-amber-500/20 text-amber-500 border-none px-1 h-4 text-[8px]">Expert</Badge> : item.time}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InteractionCard({ icon, title, description, color }: any) {
  return (
    <Card className={`border hover:scale-[1.02] transition-all cursor-pointer ${color}`}>
      <CardContent className="p-4 flex items-center gap-4">
        <div className="h-10 w-10 rounded-xl bg-background/50 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-sm">{title}</h3>
          <p className="text-[10px] text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SideActionCard({ icon, title, subtitle, color }: any) {
  return (
    <div className={`p-4 rounded-2xl border flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors ${color}`}>
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-background/50 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h4 className="text-xs font-bold">{title}</h4>
          <p className="text-[10px] text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <ChevronRight size={14} className="text-muted-foreground group-hover:text-white transition-colors" />
    </div>
  );
}

function MetricProgress({ label, value, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[11px] font-medium">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000`} 
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
