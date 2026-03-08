
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LineChart, TrendingUp, Target, Brain, AlertTriangle, Zap } from "lucide-react";

export default function AIAnalysisPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="space-y-1">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <LineChart className="text-teal-400" /> AI Performance Analysis
        </h1>
        <p className="text-muted-foreground">Deep insights into your learning progress and mastery.</p>
      </section>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="glass-card border-none bg-background/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tighter">Current Mastery</CardTitle>
            <div className="text-4xl font-bold text-primary">82%</div>
          </CardHeader>
          <CardContent>
            <Progress value={82} className="h-2" />
            <p className="text-[10px] text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-400" /> +5% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-background/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tighter">Study Velocity</CardTitle>
            <div className="text-4xl font-bold text-accent">14.5h</div>
          </CardHeader>
          <CardContent>
            <Progress value={65} className="h-2" />
            <p className="text-[10px] text-muted-foreground mt-2">Goal: 20h / week</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-background/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tighter">AI Confidence</CardTitle>
            <div className="text-4xl font-bold text-emerald-400">High</div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i <= 4 ? "bg-emerald-400" : "bg-white/10"}`} />
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground mt-2">Ready for Mock Test</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="text-orange-400 h-5 w-5" /> Weak Topic Finder
            </CardTitle>
            <CardDescription>AI identified topics that need more practice.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { topic: "Integral Calculus", score: "42%", status: "Critical" },
              { topic: "Organic Chemistry", score: "58%", status: "Needs Review" },
              { topic: "Ancient Indian History", score: "62%", status: "Improving" }
            ].map((item) => (
              <div key={item.topic} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <p className="font-bold text-sm">{item.topic}</p>
                  <p className="text-[10px] text-muted-foreground">Accuracy: {item.score}</p>
                </div>
                <Badge variant={item.status === "Critical" ? "destructive" : "outline"} className="text-[9px]">
                  {item.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="text-yellow-400 h-5 w-5" /> Smart Recommendations
            </CardTitle>
            <CardDescription>AI-generated study path for today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
              <p className="text-xs font-bold flex items-center gap-2">
                <Target className="h-3 w-3" /> Focus Priority
              </p>
              <p className="text-sm">Complete the 'Trigonometry Deep Dive' module to bridge your geometry gap.</p>
            </div>
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 space-y-2">
              <p className="text-xs font-bold flex items-center gap-2">
                <Brain className="h-3 w-3" /> Revision Tip
              </p>
              <p className="text-sm">Review 'Cell Division' notes—you haven't practiced this in 4 days.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
