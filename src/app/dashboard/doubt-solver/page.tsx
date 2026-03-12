"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { aiDoubtSolver, DoubtSolverOutput } from "@/ai/flows/ai-doubt-solver-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Loader2, 
  Send, 
  Volume2, 
  Globe, 
  Mic, 
  Bot, 
  Camera, 
  CheckCircle2, 
  LineChart, 
  BrainCircuit, 
  BookOpen, 
  Zap, 
  Activity, 
  Box,
  Calculator,
  Beaker,
  Dna,
  Library,
  TrendingUp,
  Map,
  Scale
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";

const SUBJECT_CONFIG: Record<string, { name: string, icon: any, color: string, subColor: string, secondaryAction: string, secondaryIcon: any }> = {
  math: { name: 'Mathematics', icon: Calculator, color: 'bg-primary', subColor: 'text-primary', secondaryAction: 'Math Formulas', secondaryIcon: BookOpen },
  physics: { name: 'Physics', icon: Zap, color: 'bg-blue-600', subColor: 'text-blue-600', secondaryAction: 'Physics Laws', secondaryIcon: Scale },
  chemistry: { name: 'Chemistry', icon: Beaker, color: 'bg-purple-600', subColor: 'text-purple-600', secondaryAction: 'Periodic Table', secondaryIcon: Grid3X3 },
  biology: { name: 'Biology', icon: Dna, color: 'bg-emerald-600', subColor: 'text-emerald-600', secondaryAction: 'Anatomy Atlas', secondaryIcon: Library },
  history: { name: 'History', icon: Library, color: 'bg-amber-700', subColor: 'text-amber-700', secondaryAction: 'Historical Timeline', secondaryIcon: Activity },
  geography: { name: 'Geography', icon: Map, color: 'bg-cyan-600', subColor: 'text-cyan-600', secondaryAction: 'World Atlas', secondaryIcon: Globe },
  economics: { name: 'Economics', icon: TrendingUp, color: 'bg-indigo-600', subColor: 'text-indigo-600', secondaryAction: 'Market Data', secondaryIcon: LineChart },
  general: { name: 'General Academic', icon: Bot, color: 'bg-slate-800', subColor: 'text-slate-800', secondaryAction: 'Study Resources', secondaryIcon: BookOpen }
};

function Grid3X3(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>
  );
}

function DoubtSolverContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") || "general";
  const config = SUBJECT_CONFIG[cat] || SUBJECT_CONFIG.general;
  
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();
  
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [lastSolution, setLastSolution] = useState<DoubtSolverOutput | null>(null);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    setLoading(true);
    try {
      const response = await aiDoubtSolver({ 
        questionText: `[Subject: ${config.name}] ${input}`,
        language 
      });

      setLastSolution(response);
      
      // Log AI Activity
      if (db && user?.uid) {
        const activityRef = collection(db, "users", user.uid, "activity");
        addDocumentNonBlocking(activityRef, {
          type: 'doubt-solver',
          title: `Doubt Solved (${config.name})`,
          description: input.substring(0, 50) + (input.length > 50 ? '...' : ''),
          timestamp: new Date().toISOString(),
          subject: config.name,
          language: language
        });
      }

    } catch (err) {
      toast({
        variant: "destructive",
        title: "Tutor Unavailable",
        description: "I'm having trouble connecting right now. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async () => {
    if (!lastSolution) return;
    setVoicing(true);
    try {
      const response = await voiceStudio({ text: lastSolution.solution, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Voice Error", description: "Could not generate audio." });
    } finally {
      setVoicing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-page-in pb-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`h-12 w-12 ${config.color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/10`}>
            <config.icon size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-headline font-bold">AI {config.name} Solver</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Powered by Pathshala AI</p>
          </div>
        </div>
        {lastSolution && (
          <Badge className="bg-emerald-500 text-white border-none h-8 px-4 font-bold animate-in zoom-in">
            <CheckCircle2 size={14} className="mr-2" /> Solved
          </Badge>
        )}
      </header>

      <div className="grid lg:grid-cols-[450px_1fr] gap-8">
        {/* Input Panel */}
        <div className="space-y-6">
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg">Input Panel</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="relative">
                <textarea 
                  placeholder={`Describe your ${config.name.toLowerCase()} problem here...`}
                  className="w-full min-h-[150px] p-4 rounded-2xl bg-slate-50 border border-slate-100 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className={`h-12 rounded-xl font-bold gap-2 border-slate-200 ${config.subColor} hover:bg-slate-50`}>
                  <Camera size={18} /> Upload Photo
                </Button>
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 border-slate-200 text-emerald-600 hover:bg-emerald-50">
                  <Mic size={18} /> Voice Input
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="ghost" className="h-12 rounded-xl font-bold gap-2 text-slate-500 hover:bg-slate-100 justify-start px-4">
                  <config.secondaryIcon size={18} /> {config.secondaryAction}
                </Button>
                <Button variant="ghost" className="h-12 rounded-xl font-bold gap-2 text-slate-500 hover:bg-slate-100 justify-start px-4">
                  <Activity size={18} /> Quick Constants
                </Button>
              </div>

              {/* Dynamic Diagram Placeholder */}
              <div className="mt-4 p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center justify-center min-h-[200px] relative group overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${config.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                <config.icon size={64} className="text-slate-200 group-hover:scale-110 transition-transform duration-500" strokeWidth={1} />
                <p className="text-[10px] uppercase font-bold text-slate-300 mt-4 tracking-widest">Subject Context Visualizer</p>
              </div>

              <Button 
                className={`w-full h-14 rounded-2xl font-bold text-lg shadow-xl shadow-black/10 gap-2 ${config.color}`}
                onClick={handleSend}
                disabled={loading || !input.trim()}
              >
                {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                {loading ? "AI Reasoning..." : `Solve ${config.name}`}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Solution Panel */}
        <div className="space-y-6">
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[600px] flex flex-col">
            <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <BrainCircuit className={config.subColor} /> Step-Step Solution
              </CardTitle>
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 gap-2 font-bold text-xs text-slate-500 hover:text-primary"
                  onClick={handleReadAloud}
                  disabled={!lastSolution || voicing}
                >
                  {voicing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 size={14} />}
                  Read Aloud
                </Button>
                <div className="flex items-center gap-2 border-l pl-4">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                    <SelectTrigger className="h-8 w-[100px] border-none bg-slate-100 rounded-full font-bold text-[11px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 flex-1">
              {!lastSolution && !loading ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
                  <config.icon size={80} strokeWidth={1} className="text-slate-400" />
                  <p className="text-xl font-medium">Input your {config.name.toLowerCase()} problem to begin.</p>
                </div>
              ) : loading ? (
                <div className="h-full flex flex-col items-center justify-center space-y-6">
                  <div className="relative">
                    <div className={`h-24 w-24 border-4 ${config.subColor}/10 border-t-${config.subColor} rounded-full animate-spin`} />
                    <Bot size={40} className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${config.subColor}`} />
                  </div>
                  <p className="font-bold text-slate-400 animate-pulse uppercase tracking-widest text-xs">AI analyzing concepts...</p>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="prose prose-slate max-w-none">
                    <div className="whitespace-pre-wrap leading-relaxed text-slate-700 text-lg font-medium bg-slate-50/50 p-8 rounded-3xl border border-slate-100 shadow-inner">
                      {lastSolution?.solution}
                    </div>
                  </div>

                  {lastSolution?.explanation && (
                    <div className="space-y-4">
                      <h4 className={`text-sm font-bold uppercase tracking-widest ${config.subColor} flex items-center gap-2`}>
                        <Bot size={16} /> Teacher's Insight
                      </h4>
                      <p className={`italic text-slate-500 bg-slate-50 p-6 rounded-2xl border-l-4 ${config.color.replace('bg-', 'border-')} leading-relaxed`}>
                        "{lastSolution.explanation}"
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-6 border-t">
                    <Button variant="secondary" className="rounded-xl font-bold gap-2">
                      <LineChart size={16} /> Visual Insight
                    </Button>
                    <Button variant="outline" className="rounded-xl font-bold border-slate-200">
                      Explain Current Step
                    </Button>
                    <Button variant="outline" className="rounded-xl font-bold border-slate-200">
                      Practice Similar Problems
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function DoubtSolverPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <DoubtSolverContent />
    </Suspense>
  );
}
