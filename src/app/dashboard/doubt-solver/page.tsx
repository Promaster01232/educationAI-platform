"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { aiDoubtSolver, DoubtSolverOutput } from "@/ai/flows/ai-doubt-solver-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Loader2, 
  Send, 
  Volume2, 
  Globe, 
  Mic, 
  Bot, 
  Camera, 
  CheckCircle2, 
  BrainCircuit, 
  BookOpen, 
  Zap, 
  Calculator,
  Beaker,
  Dna,
  Library,
  TrendingUp,
  Map,
  Scale,
  Sparkles
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";

const SUBJECT_CONFIG: Record<string, { name: string, icon: any, color: string, subColor: string }> = {
  math: { name: 'Mathematics', icon: Calculator, color: 'bg-primary', subColor: 'text-primary' },
  physics: { name: 'Physics', icon: Zap, color: 'bg-blue-600', subColor: 'text-blue-600' },
  chemistry: { name: 'Chemistry', icon: Beaker, color: 'bg-purple-600', subColor: 'text-purple-600' },
  biology: { name: 'Biology', icon: Dna, color: 'bg-emerald-600', subColor: 'text-emerald-600' },
  history: { name: 'History', icon: Library, color: 'bg-amber-700', subColor: 'text-amber-700' },
  geography: { name: 'Geography', icon: Map, color: 'bg-cyan-600', subColor: 'text-cyan-600' },
  economics: { name: 'Economics', icon: TrendingUp, color: 'bg-indigo-600', subColor: 'text-indigo-600' },
  general: { name: 'General Academic', icon: Bot, color: 'bg-slate-800', subColor: 'text-slate-800' }
};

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
        description: "I'm having trouble connecting to the brain center. Please try again.",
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
      toast({ variant: "destructive", title: "Voice Error", description: "Audio generation failed." });
    } finally {
      setVoicing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-page-in pb-20">
      <header className="flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-5">
          <div className={`h-14 w-14 ${config.color} rounded-[1.25rem] flex items-center justify-center text-white shadow-2xl shadow-black/10 animate-float-subtle`}>
            <config.icon size={32} />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-3xl font-headline font-bold tracking-tight">AI {config.name} Solver</h1>
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-primary animate-pulse" />
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">Zero-Block Intelligence</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {lastSolution && (
            <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200 h-9 px-5 font-bold animate-in zoom-in rounded-full">
              <CheckCircle2 size={14} className="mr-2" /> Academic Verified
            </Badge>
          )}
          <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
            <SelectTrigger className="h-9 w-[120px] rounded-full border-slate-200 bg-white font-bold text-xs shadow-sm">
              <Globe size={14} className="mr-2 text-primary" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Hindi">Hindi</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <div className="grid lg:grid-cols-[420px_1fr] gap-10 items-start">
        {/* Input Panel - No Header */}
        <div className="space-y-6 animate-in fade-in slide-in-from-left-6 duration-1000 stagger-1">
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md hover-lift">
            <CardContent className="p-8 space-y-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition duration-1000" />
                <textarea 
                  placeholder={`Paste your ${config.name.toLowerCase()} question or describe the problem...`}
                  className="relative w-full min-h-[220px] p-6 rounded-[1.75rem] bg-slate-50/50 border border-slate-100 text-lg font-medium focus:outline-none focus:bg-white transition-all resize-none shadow-inner"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-14 rounded-2xl font-bold gap-3 border-slate-200 text-slate-600 hover:bg-slate-50 tap-scale">
                  <Camera size={20} className="text-primary" /> Scan Image
                </Button>
                <Button variant="outline" className="h-14 rounded-2xl font-bold gap-3 border-slate-200 text-slate-600 hover:bg-slate-50 tap-scale">
                  <Mic size={20} className="text-emerald-500" /> Voice Ask
                </Button>
              </div>

              <Button 
                className={`w-full h-16 rounded-[1.5rem] font-bold text-xl shadow-2xl shadow-primary/20 gap-3 transition-all ${config.color} active:scale-95`}
                onClick={handleSend}
                disabled={loading || !input.trim()}
              >
                {loading ? <Loader2 className="animate-spin" /> : <Zap size={22} className="fill-white" />}
                {loading ? "Reasoning..." : `Solve Problem`}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none bg-primary/5 rounded-[2.5rem] p-8 text-center space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Pro Tip</p>
            <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
              "You can ask for diagrams, graphs, or historical maps! Pathshala AI Visualizer will generate them instantly."
            </p>
          </Card>
        </div>

        {/* Result Panel - No Header */}
        <div className="space-y-8 animate-in fade-in slide-in-from-right-6 duration-1000 stagger-2">
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[650px] flex flex-col hover-lift">
            <CardContent className="p-10 md:p-14 flex-1">
              {!lastSolution && !loading ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40">
                  <div className="h-24 w-24 rounded-full bg-slate-50 flex items-center justify-center shadow-inner">
                    <BookOpen size={48} strokeWidth={1} className="text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-slate-800">Ready to Learn</p>
                    <p className="text-slate-500 max-w-xs mx-auto">Input your problem on the left to see the step-by-step academic breakdown.</p>
                  </div>
                </div>
              ) : loading ? (
                <div className="h-full flex flex-col items-center justify-center space-y-8">
                  <div className="relative">
                    <div className="h-32 w-32 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Bot size={48} className="text-primary animate-pulse" />
                    </div>
                    <div className="absolute -inset-4 bg-primary/5 rounded-full animate-pulse-aura" />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="font-bold text-slate-800 text-lg">AI Thinking...</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">Analyzing subject concepts & rules</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-10 animate-in fade-in zoom-in-95 duration-700">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                    <div className="flex items-center gap-3">
                      <BrainCircuit className={config.subColor} />
                      <h2 className="text-xl font-bold">Academic Breakdown</h2>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-10 gap-2 font-bold text-primary hover:bg-primary/5 rounded-full px-5 tap-scale"
                      onClick={handleReadAloud}
                      disabled={voicing}
                    >
                      {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 size={18} />}
                      Read Aloud
                    </Button>
                  </div>

                  <div className="prose prose-slate max-w-none">
                    <div className="whitespace-pre-wrap leading-relaxed text-slate-700 text-xl font-medium bg-slate-50/50 p-10 rounded-[2rem] border border-slate-100 shadow-inner">
                      {lastSolution?.solution}
                    </div>
                  </div>

                  {lastSolution?.explanation && (
                    <div className="space-y-5 animate-in slide-in-from-bottom-4 duration-1000 stagger-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-8 bg-primary rounded-full" />
                        <h4 className={`text-xs font-bold uppercase tracking-[0.2em] ${config.subColor}`}>Teacher's Insight</h4>
                      </div>
                      <div className="p-8 rounded-[2rem] bg-gradient-to-br from-white to-slate-50 border-l-8 border-primary shadow-sm">
                        <p className="italic text-slate-600 text-lg leading-relaxed">
                          "{lastSolution.explanation}"
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 pt-10 border-t border-slate-100 stagger-4">
                    <Button variant="secondary" className="h-12 px-6 rounded-xl font-bold gap-2 text-primary shadow-sm hover:shadow-md tap-scale">
                      View Visual Concepts
                    </Button>
                    <Button variant="outline" className="h-12 px-6 rounded-xl font-bold border-slate-200 tap-scale">
                      Explain This Step
                    </Button>
                    <Button variant="outline" className="h-12 px-6 rounded-xl font-bold border-slate-200 tap-scale">
                      Practice Similar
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
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="space-y-4 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] animate-pulse">Initializing Solver...</p>
        </div>
      </div>
    }>
      <DoubtSolverContent />
    </Suspense>
  );
}