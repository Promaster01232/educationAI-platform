
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Briefcase, FileUser, MessageSquare, Compass, Sparkles, ArrowRight, Loader2, BookOpen, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getCareerRoadmap, CareerAdvisorOutput } from "@/ai/flows/ai-career-advisor-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";

export default function AICareerPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [roadmap, setRoadmap] = useState<CareerAdvisorOutput | null>(null);

  const handleGetRoadmap = async () => {
    setIsGenerating(true);
    setRoadmap(null);
    try {
      const response = await getCareerRoadmap({
        careerGoal: "Software Developer",
        currentSkills: "Student, Class 12, interest in coding"
      });
      setRoadmap(response);
      toast({
        title: "Career Roadmap Generated",
        description: "Your personalized path has been successfully generated.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not create roadmap. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReadAloud = async () => {
    if (!roadmap) return;
    setVoicing(true);
    try {
      const fullText = `Roadmap: ${roadmap.roadmap}. Required Skills: ${roadmap.skillsToLearn.join(', ')}`;
      const response = await voiceStudio({ text: fullText, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for this roadmap.",
      });
    } finally {
      setVoicing(false);
    }
  };

  const handleToolClick = (toolName: string) => {
    toast({
      title: `Launching ${toolName}`,
      description: "Initializing AI models for your personalized session...",
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-page-in">
      <section className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-10 md:p-16 rounded-[3rem] border border-white/5 relative overflow-hidden shadow-2xl shadow-emerald-500/5">
        <div className="relative z-10 max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight">AI Career Advisor</h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Build your professional future with AI-powered resume builders, interview practice, and expert career paths tailored to your scores.
          </p>
          <Button 
            className="bg-emerald-500 hover:bg-emerald-600 font-bold px-10 h-14 text-lg shadow-xl shadow-emerald-500/30 transition-all hover-lift active:scale-95" 
            onClick={handleGetRoadmap}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                Analyzing Potential...
              </>
            ) : (
              "Generate Your Roadmap"
            )}
          </Button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none -mr-20 -mb-20">
          <Compass size={400} className="animate-floating" />
        </div>
      </section>

      {roadmap && (
        <Card className="animate-in zoom-in-95 duration-700 border-none shadow-2xl bg-white overflow-hidden">
          <CardHeader className="bg-emerald-50/50 border-b p-8 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Compass className="text-emerald-500" /> Your Software Developer Roadmap
              </CardTitle>
              <CardDescription>AI-generated curriculum based on current industry trends.</CardDescription>
            </div>
            <Button 
              variant="outline" 
              className="gap-2 font-bold border-emerald-200 text-emerald-700" 
              onClick={handleReadAloud}
              disabled={voicing}
            >
              {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
              Listen to Roadmap
            </Button>
          </CardHeader>
          <CardContent className="p-8 grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-emerald-500" /> Step-by-Step Path
              </h3>
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm">
                {roadmap.roadmap}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Target className="h-5 w-5 text-emerald-500" /> Key Skills to Master
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {roadmap.skillsToLearn.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold text-slate-700 hover:bg-emerald-50 transition-colors">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CareerToolCard 
          icon={<FileUser />} 
          title="AI Resume Builder" 
          desc="Create industry-standard resumes instantly." 
          onClick={() => handleToolClick("AI Resume Builder")}
        />
        <CareerToolCard 
          icon={<MessageSquare />} 
          title="Interview Prep" 
          desc="Practice with an AI interviewer." 
          onClick={() => handleToolClick("Interview Prep")}
        />
        <CareerToolCard 
          icon={<Sparkles />} 
          title="Skill Suggestion" 
          desc="What should you learn next?" 
          onClick={() => handleToolClick("Skill Suggestion")}
        />
        <CareerToolCard 
          icon={<Briefcase />} 
          title="Job Search" 
          desc="Matching jobs based on your score." 
          onClick={() => handleToolClick("Job Search")}
        />
      </div>
    </div>
  );
}

function CareerToolCard({ icon, title, desc, onClick }: any) {
  return (
    <Card 
      className="glass-card border-white/5 hover:border-emerald-500/50 transition-all group cursor-pointer bg-white/60 hover-lift shadow-xl"
      onClick={onClick}
    >
      <CardContent className="p-8 space-y-4 text-center">
        <div className="h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto text-emerald-500 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-inner">
          {icon}
        </div>
        <div className="space-y-1">
          <h3 className="font-bold text-base text-slate-800">{title}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
        </div>
      </CardContent>
    </Card>
  );
}
