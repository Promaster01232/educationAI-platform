"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Target, 
  Briefcase, 
  Compass, 
  Sparkles, 
  Loader2, 
  BookOpen, 
  Volume2, 
  Globe, 
  GraduationCap, 
  Trophy,
  Lightbulb
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getCareerRoadmap, CareerAdvisorOutput } from "@/ai/flows/ai-career-advisor-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AICareerPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [voicing, setVoicing] = useState(false);
  
  // Form State
  const [interest, setInterest] = useState("");
  const [currentClass, setCurrentClass] = useState("Class 10");
  const [percentage, setPercentage] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  
  const [roadmap, setRoadmap] = useState<CareerAdvisorOutput | null>(null);

  const handleGetRoadmap = async () => {
    if (!interest.trim()) {
      toast({ variant: "destructive", title: "Missing Information", description: "Please tell us about your interests." });
      return;
    }
    
    setIsGenerating(true);
    setRoadmap(null);
    try {
      const response = await getCareerRoadmap({
        interest,
        currentClass,
        percentage,
        language
      });
      setRoadmap(response);
      toast({
        title: "Roadmap Ready!",
        description: `Generated a personalized path in ${language}.`,
      });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Could not create roadmap. Please try again." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReadAloud = async () => {
    if (!roadmap) return;
    setVoicing(true);
    try {
      const fullText = `Roadmap: ${roadmap.roadmap}. Suggested Careers: ${roadmap.suggestedCareers.join(', ')}. Skills: ${roadmap.skillsToLearn.join(', ')}`;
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
    <div className="max-w-6xl mx-auto space-y-8 animate-page-in pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600/10 via-teal-500/5 to-transparent p-8 md:p-16 rounded-[3rem] border border-emerald-100/20 relative overflow-hidden shadow-sm">
        <div className="relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs tracking-widest uppercase">
              <Sparkles className="h-4 w-4 animate-pulse" /> AI-Powered Future Planning
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-slate-900">
              Your Personalized <br />
              <span className="text-emerald-500">Career Roadmap</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
              Tell us about your passions and current academic standing. Our AI will build a step-by-step path to your dream career.
            </p>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-3xl overflow-hidden p-6 md:p-8 space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Your Interests</Label>
                <Input 
                  placeholder="e.g. Coding, Space, Arts, Medicine..." 
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Current Class</Label>
                  <Select value={currentClass} onValueChange={setCurrentClass}>
                    <SelectTrigger className="rounded-xl border-slate-100 bg-slate-50/50 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "Undergraduate", "Postgraduate"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Percentage (%)</Label>
                  <Input 
                    type="number"
                    placeholder="e.g. 85" 
                    className="rounded-xl border-slate-100 bg-slate-50/50 h-11"
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Language</Label>
                <div className="flex items-center gap-3 px-4 h-11 bg-slate-50/50 rounded-xl border border-slate-100">
                  <Globe className="h-4 w-4 text-emerald-600" />
                  <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                    <SelectTrigger className="border-none bg-transparent font-bold text-emerald-800 text-sm focus:ring-0 p-0 h-auto">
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

            <Button 
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold h-12 rounded-xl shadow-lg shadow-emerald-500/20 transition-all hover-lift" 
              onClick={handleGetRoadmap}
              disabled={isGenerating}
            >
              {isGenerating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
              {isGenerating ? "Analyzing Potential..." : "Build My Roadmap"}
            </Button>
          </Card>
        </div>
      </section>

      {/* Result Section */}
      {roadmap && (
        <div className="grid gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Card className="border-none shadow-2xl bg-white overflow-hidden rounded-[2.5rem]">
            <CardHeader className="bg-emerald-50/50 border-b p-8 md:p-12 flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl md:text-3xl flex items-center gap-3 font-headline">
                  <Compass className="text-emerald-500 h-8 w-8" /> Your Path to Success
                </CardTitle>
                <CardDescription className="text-emerald-700/60 font-medium">AI Career Report in {language}</CardDescription>
              </div>
              <Button 
                variant="outline" 
                className="gap-2 font-bold border-emerald-200 text-emerald-700 h-11 px-6 rounded-xl hover:bg-emerald-50 transition-colors" 
                onClick={handleReadAloud}
                disabled={voicing}
              >
                {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
                Listen to Report
              </Button>
            </CardHeader>
            <CardContent className="p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Roadmap Column */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                      <BookOpen className="h-6 w-6 text-emerald-500" /> Career Roadmap
                    </h3>
                    <div className="whitespace-pre-wrap text-slate-600 leading-relaxed font-medium bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                      {roadmap.roadmap}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                      <Lightbulb className="h-6 w-6 text-emerald-500" /> Suggested Careers
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {roadmap.suggestedCareers.map((career, idx) => (
                        <div key={idx} className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-full text-sm border border-emerald-100">
                          {career}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skills Column */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <Target className="h-6 w-6 text-emerald-500" /> Critical Skills to Master
                  </h3>
                  <div className="grid gap-4">
                    {roadmap.skillsToLearn.map((skill, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-100 font-bold text-slate-800 shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
                          <Trophy className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">{skill}</p>
                        </div>
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                    ))}
                  </div>
                  
                  <Card className="bg-emerald-500 text-white border-none p-6 rounded-3xl mt-8">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Mentor Tip</p>
                    <p className="text-sm leading-relaxed font-medium">
                      Start focusing on one technical and one soft skill every month. Consistency is your greatest advantage at this stage.
                    </p>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
