
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, Target, CheckCircle2, ListTodo, Plus } from "lucide-react";

export default function AIPlannerPage() {
  const schedule = [
    { time: "09:00 AM", task: "Mathematics - Calculus", duration: "1.5h", status: "completed" },
    { time: "11:00 AM", task: "Physics - Thermodynamics", duration: "2h", status: "current" },
    { time: "02:00 PM", task: "AI Mock Test 01", duration: "1h", status: "pending" },
    { time: "04:00 PM", task: "Vocabulary Builder", duration: "30m", status: "pending" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <CalendarIcon className="text-amber-400" /> AI Study Planner
          </h1>
          <p className="text-muted-foreground">Dynamic scheduling tailored to your exam dates.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Create Custom Plan
        </Button>
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
              <div>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Monday, May 24, 2024</CardDescription>
              </div>
              <Badge variant="outline" className="border-primary/20 text-primary">AI Optimized</Badge>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {schedule.map((item, idx) => (
                  <div key={idx} className={`flex items-start gap-4 p-4 rounded-2xl border ${item.status === 'current' ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/20' : 'border-white/5'}`}>
                    <div className="pt-1">
                      {item.status === 'completed' ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      ) : item.status === 'current' ? (
                        <Clock className="h-5 w-5 text-primary animate-pulse" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-white/10" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className={`font-bold ${item.status === 'completed' ? 'text-muted-foreground line-through' : ''}`}>{item.task}</p>
                        <span className="text-xs text-muted-foreground">{item.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Duration: {item.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg">Monthly Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span>SSC GD Mastery</span>
                  <span>75%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[75%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span>Mock Test Score</span>
                  <span>Avg 82%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[82%]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-orange-400/5 border-orange-400/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="text-orange-400 h-5 w-5" /> Exam Countdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <p className="text-4xl font-bold text-orange-400">14</p>
                <p className="text-xs uppercase tracking-widest font-bold mt-1">Days Until SSC CGL</p>
              </div>
              <Button variant="outline" className="w-full border-orange-400/20 hover:bg-orange-400/10 text-orange-400">View Exam Hub</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
