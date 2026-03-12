"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { aiDoubtSolver, DoubtSolverOutput } from "@/ai/flows/ai-doubt-solver-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Image as ImageIcon, Send, Loader2, BookOpen, AlertCircle, Volume2, Globe } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function DoubtSolverContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") || "general";
  const { toast } = useToast();
  
  const subjectName = cat === 'math' ? 'Mathematics' : 
                      cat === 'physics' ? 'Physics' : 
                      cat === 'chemistry' ? 'Chemistry' : 
                      cat === 'biology' ? 'Biology' : 
                      cat === 'history' ? 'History' : 
                      cat === 'geography' ? 'Geography' :
                      cat === 'economics' ? 'Economics' : 'Academic';

  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState<string | null>(null);
  const [result, setResult] = useState<DoubtSolverOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSolve = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await aiDoubtSolver({ 
        questionText: `[Subject: ${subjectName}] ${question}`,
        language 
      });
      setResult(response);
    } catch (err) {
      setError("Failed to solve doubt. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async (text: string, id: string) => {
    setVoicing(id);
    try {
      const response = await voiceStudio({ text, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      } else {
        throw new Error("No audio generated");
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for this content.",
      });
    } finally {
      setVoicing(null);
    }
  };

  const handleImageUpload = () => {
    toast({ title: "Scan coming soon", description: "Camera/Photo integration is being updated." });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-page-in">
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-headline font-bold">AI {subjectName} Solver</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Ask anything about {subjectName}. Get step-by-step solutions instantly in your preferred language.
        </p>
      </section>

      <Card className="border-primary/20 shadow-xl overflow-hidden hover-lift bg-white/60 backdrop-blur-md">
        <CardContent className="p-0">
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Ask Your Question</label>
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 text-primary" />
                <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                  <SelectTrigger className="w-[110px] h-8 text-[11px] font-bold border-none bg-slate-100 rounded-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Textarea
              placeholder={`Type your ${subjectName} question here...`}
              className="min-h-[150px] text-lg resize-none border-none focus-visible:ring-0 p-0 shadow-none bg-transparent"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary tap-scale" onClick={handleImageUpload}>
                  <Camera className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary tap-scale" onClick={handleImageUpload}>
                  <ImageIcon className="h-5 w-5" />
                </Button>
              </div>
              <Button onClick={handleSolve} disabled={loading || !question.trim()} className="shadow-lg shadow-primary/25 rounded-xl font-bold">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Solving...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" /> Solve Now
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
          <Card className="hover-lift border-none shadow-lg overflow-hidden bg-white">
            <CardHeader className="bg-primary/5 rounded-t-lg flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-primary" /> Step-by-Step Solution
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 font-bold text-xs" 
                onClick={() => handleReadAloud(result.solution, 'sol')}
                disabled={voicing === 'sol'}
              >
                {voicing === 'sol' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                Listen
              </Button>
            </CardHeader>
            <CardContent className="p-6 prose max-w-none prose-blue">
              <div className="whitespace-pre-wrap leading-relaxed text-slate-700">{result.solution}</div>
            </CardContent>
          </Card>

          <Card className="hover-lift border-none shadow-lg overflow-hidden bg-white">
            <CardHeader className="bg-accent/5 rounded-t-lg flex flex-row items-center justify-between">
              <CardTitle className="text-accent-foreground flex items-center gap-2 text-lg">
                <BrainCircuit className="h-5 w-5" /> Conceptual Explanation
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 font-bold text-xs" 
                onClick={() => handleReadAloud(result.explanation, 'exp')}
                disabled={voicing === 'exp'}
              >
                {voicing === 'exp' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                Listen
              </Button>
            </CardHeader>
            <CardContent className="p-6 prose max-w-none prose-cyan">
              <div className="whitespace-pre-wrap leading-relaxed text-slate-700">{result.explanation}</div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function DoubtSolverPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <DoubtSolverContent />
    </Suspense>
  );
}

function BrainCircuit(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4.5V10" />
      <path d="M18 11V16" />
      <path d="M6 11V16" />
      <path d="M12 16V21" />
      <path d="M12 10C10.8954 10 10 9.10457 10 8C10 6.89543 10.8954 6 12 6C13.1046 6 14 6.89543 14 8C14 9.10457 13.1046 10 12 10Z" />
      <path d="M18 16C16.8954 16 16 15.1046 16 14C16 12.8954 16.8954 12 18 12C19.1046 12 20 12.8954 20 14C20 15.1046 19.1046 16 18 16Z" />
      <path d="M6 16C4.89543 16 4 15.1046 4 14C4 12.8954 4.89543 12 6 12C7.10457 12 8 12.8954 8 14C8 15.1046 7.10457 16 6 16Z" />
    </svg>
  );
}
