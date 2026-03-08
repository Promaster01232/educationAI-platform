
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  Zap,
  Play,
  ArrowUpRight
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-br from-primary/10 to-accent/5 p-8 rounded-3xl border border-white/5 shadow-inner">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
            <Zap className="h-4 w-4 fill-primary" /> Personalized AI Tutor
          </div>
          <h1 className="text-3xl font-headline font-bold text-white">Namaste, Student!</h1>
          <p className="text-muted-foreground max-w-lg">
            Ready to ace your exams? Pathshala AI has updated your study plan based on yesterday's performance.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-background/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10">
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Current Streak</p>
            <p className="text-2xl font-bold text-primary">12 Days</p>
          </div>
          <div className="h-10 w-[1px] bg-white/10"></div>
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Global Rank</p>
            <p className="text-2xl font-bold text-accent">#1,248</p>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Updates & Recommended */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Latest Updates Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-headline font-bold flex items-center gap-2">
                <Rss className="h-5 w-5 text-primary" /> Latest Updates
              </h2>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <UpdateCard 
                category="Exam Date" 
                title="SSC GD Constable 2024 Dates Announced" 
                time="2 hours ago" 
                image="https://picsum.photos/seed/ssc-up/400/200"
              />
              <UpdateCard 
                category="New Resource" 
                title="Class 10 Physics Chapter 4 - AI Notes Added" 
                time="5 hours ago" 
                image="https://picsum.photos/seed/phys-up/400/200"
              />
            </div>
          </section>

          {/* Recommended Study Section */}
          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" /> Recommended for You
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <RecommendationCard 
                title="Calculus Integration" 
                subject="Maths - Class 12" 
                type="Practice Quiz" 
                icon={<BrainCircuit className="text-teal-400" />}
              />
              <RecommendationCard 
                title="Ancient India" 
                subject="UPSC History" 
                type="Mock Test" 
                icon={<BookOpen className="text-indigo-400" />}
              />
              <RecommendationCard 
                title="English Tenses" 
                subject="Grammar Section" 
                type="Concept Card" 
                icon={<Star className="text-amber-400" />}
              />
            </div>
          </section>

          {/* AI Tutor Chat Snippet */}
          <section className="space-y-4">
            <h2 className="text-lg font-medium text-muted-foreground">Recent AI Session</h2>
            <Card className="glass-card overflow-hidden bg-background/20">
              <CardContent className="p-6 space-y-6">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10 border-2 border-primary/20">
                    <AvatarImage src="https://picsum.photos/seed/bot/40/40" />
                  </Avatar>
                  <div className="space-y-2 flex-1">
                    <div className="rounded-2xl rounded-tl-none bg-muted/30 p-4 text-sm leading-relaxed border border-white/5">
                      Hello! I noticed you were struggling with <strong>Organic Chemistry</strong> nomenclature. Would you like to review the IUPAC rules for Alkanes today?
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-[10px] h-7 rounded-full bg-primary/5 hover:bg-primary/20">Yes, let's review</Button>
                      <Button size="sm" variant="outline" className="text-[10px] h-7 rounded-full bg-muted/50">Later</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Right Column: Profile & Stats */}
        <div className="space-y-8">
          <Card className="glass-card border-accent/20 bg-accent/5 overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center justify-between">
                Goal Progress
                <TrendingUp size={16} className="text-accent" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">SSC Prep Completion</span>
                  <span className="font-bold">78%</span>
                </div>
                <Progress value={78} className="h-2 bg-muted shadow-inner" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background/40 p-4 rounded-2xl border border-white/5 text-center">
                  <p className="text-xl font-bold">145</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Doubts Solved</p>
                </div>
                <div className="bg-background/40 p-4 rounded-2xl border border-white/5 text-center">
                  <p className="text-xl font-bold">2.4k</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Points</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <section className="space-y-4">
            <h2 className="text-lg font-medium text-muted-foreground">Next Scheduled</h2>
            <Card className="glass-card border-primary/20">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex flex-col items-center justify-center border border-primary/20 shrink-0">
                    <span className="text-[10px] font-bold text-primary uppercase">Nov</span>
                    <span className="text-lg font-bold">14</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold truncate">Live Mock Battle</h4>
                    <p className="text-[11px] text-muted-foreground">General Intelligence - 6:00 PM</p>
                  </div>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-primary">
                    <Play size={16} fill="currentColor" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          <Card className="glass-card border-white/5">
            <CardHeader>
              <CardTitle className="text-lg">Daily Leaderboard</CardTitle>
              <CardDescription className="text-[10px]">Top performers in your region</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Rahul S.", points: "450 pts", rank: 1 },
                { name: "Ananya K.", points: "420 pts", rank: 2 },
                { name: "You", points: "385 pts", rank: 3, current: true },
              ].map((user, i) => (
                <div key={i} className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${user.current ? 'bg-primary/10 border border-primary/20' : 'hover:bg-white/5'}`}>
                  <span className={`w-5 text-xs font-bold ${i === 0 ? 'text-yellow-500' : 'text-muted-foreground'}`}>{user.rank}</span>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://picsum.photos/seed/user-${i}/32/32`} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xs font-bold">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground">{user.points}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function UpdateCard({ category, title, time, image }: any) {
  return (
    <Card className="overflow-hidden group border-white/5 hover:border-primary/50 transition-all cursor-pointer bg-background/40 backdrop-blur-sm">
      <div className="relative aspect-video">
        <img src={image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={title} />
        <Badge className="absolute top-2 left-2 bg-primary/90">{category}</Badge>
      </div>
      <CardContent className="p-4 space-y-2">
        <h3 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <Clock className="h-3 w-3" /> {time}
        </p>
      </CardContent>
    </Card>
  );
}

function RecommendationCard({ title, subject, type, icon }: any) {
  return (
    <div className="p-4 rounded-2xl bg-card border border-white/5 hover:border-accent/50 transition-all group cursor-pointer shadow-lg hover:shadow-accent/5">
      <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="text-xs font-bold leading-tight mb-1">{title}</h4>
      <p className="text-[10px] text-muted-foreground mb-3">{subject}</p>
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-[8px] px-1.5 h-4 border-white/10">{type}</Badge>
        <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-white" />
      </div>
    </div>
  );
}
