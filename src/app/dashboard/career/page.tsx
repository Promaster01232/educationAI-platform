"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Briefcase, FileUser, MessageSquare, Compass, Sparkles, ArrowRight, Loader2, BookOpen, Volume2, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getCareerRoadmap, CareerAdvisorOutput } from "@/ai/flows/ai-career-advisor-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AICareerPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [roadmap, setRoadmap] = useState<CareerAdvisorOutput | null>(null);

  const handleGetRoadmap = async () => {
    setIsGenerating(true);
    setRoadmap(null);
    try {
      const response = await getCareerRoadmap({
        careerGoal: "Software Developer",
        currentSkills: "Student, Class 12, interest in coding",
        language
      });
      setRoadmap(response);
      toast({
        title: "Career Roadmap Generated",
        description: `Your roadmap in ${language} is ready.`,
      });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Could not create roadmap." });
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
      toast({ variant: "destructive", title: "Voice Error", description: "Audio generation failed." });
    } finally {
      setVoicing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-page-in">
      <section className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-10 md:p-16 rounded-[3rem] border border-white/5 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight">AI Career Advisor</h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Personalized expert career paths tailored to you in your preferred language.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              className="bg-emerald-500 hover:bg-emerald-600 font-bold px-10 h-14 text-lg shadow-xl shadow-emerald-500/30 transition-all hover-lift rounded-2xl" 
              onClick={handleGetRoadmap}
              disabled={isGenerating}
            >
              {isGenerating ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : "Build Roadmap"}
            </Button>
            <div className="flex items-center gap-3 px-6 h-14 bg-white/40 rounded-2xl border border-emerald-100">
              <Globe className="h-5 w-5 text-emerald-600" />
              <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                <SelectTrigger className="w-[120px] h-9 border-none bg-transparent font-bold text-emerald-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none -mr-20 -mb-20">
          <Compass size={400} className="animate-floating" />
        </div>
      </section>

      {roadmap && (
        <Card className="animate-in zoom-in-95 duration-700 border-none shadow-2xl bg-white overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-emerald-50/50 border-b p-10 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Compass className="text-emerald-500" /> Your Roadmap ({language})
              </CardTitle>
              <CardDescription>AI-generated industry path.</CardDescription>
            </div>
            <Button 
              variant="outline" 
              className="gap-2 font-bold border-emerald-200 text-emerald-700 h-11 px-6 rounded-xl" 
              onClick={handleReadAloud}
              disabled={voicing}
            >
              {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
              Read Aloud
            </Button>
          </CardHeader>
          <CardContent className="p-10 grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-emerald-500" /> Career Path
              </h3>
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed font-medium">
                {roadmap.roadmap}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Target className="h-5 w-5 text-emerald-500" /> Critical Skills
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {roadmap.skillsToLearn.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-5 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-slate-800">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
