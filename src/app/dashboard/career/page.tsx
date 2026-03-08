
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Briefcase, FileUser, MessageSquare, Compass, Sparkles, ArrowRight } from "lucide-react";

export default function AICareerPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-4">
          <h1 className="text-4xl font-headline font-bold">AI Career Advisor</h1>
          <p className="text-muted-foreground text-lg">
            Build your professional future with AI-powered resume builders, interview practice, and expert career paths.
          </p>
          <Button className="bg-emerald-500 hover:bg-emerald-600 font-bold px-8">Get Your Career Roadmap</Button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10">
          <Compass size={300} />
        </div>
      </section>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CareerToolCard icon={<FileUser />} title="AI Resume Builder" desc="Create industry-standard resumes instantly." />
        <CareerToolCard icon={<MessageSquare />} title="Interview Prep" desc="Practice with an AI interviewer." />
        <CareerToolCard icon={<Sparkles />} title="Skill Suggestion" desc="What should you learn next?" />
        <CareerToolCard icon={<Briefcase />} title="Job Search" desc="Matching jobs based on your score." />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader>
            <CardTitle>Skill Gap Analysis</CardTitle>
            <CardDescription>Based on your dream career: Software Developer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <Target size={16} />
                  </div>
                  <p className="font-bold text-sm">Data Structures & Algorithms</p>
                </div>
                <span className="text-xs text-emerald-500 font-bold">Mastered</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500">
                    <Target size={16} />
                  </div>
                  <p className="font-bold text-sm">System Design</p>
                </div>
                <span className="text-xs text-orange-500 font-bold">Gap Identified</span>
              </div>
            </div>
            <Button variant="link" className="text-primary p-0">View full analysis <ArrowRight className="h-4 w-4 ml-1" /></Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-primary/5">
          <CardHeader>
            <CardTitle>AI Recommendation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-background/50 border border-white/5 space-y-3">
              <p className="text-sm font-medium">Try the 'Mock Interview' for Entry Level Backend roles today to improve your confidence score.</p>
              <Button size="sm" className="w-full">Start Practice</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CareerToolCard({ icon, title, desc }: any) {
  return (
    <Card className="glass-card border-white/5 hover:border-emerald-500/50 transition-all group cursor-pointer">
      <CardContent className="p-6 space-y-3 text-center">
        <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-emerald-500 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="font-bold text-sm">{title}</h3>
        <p className="text-[10px] text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}
