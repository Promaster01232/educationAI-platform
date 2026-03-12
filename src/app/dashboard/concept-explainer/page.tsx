"use client";

import { useState } from "react";
import { explainConcept, ConceptExplainerOutput } from "@/ai/flows/ai-concept-explainer-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Lightbulb, Search, GraduationCap, Volume2, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ConceptExplainerPage() {
  const { toast } = useToast();
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [result, setResult] = useState<ConceptExplainerOutput | null>(null);

  const handleExplain = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await explainConcept({ topic, language });
      setResult(response);
    } catch (err) {
      toast({ variant: "destructive", title: "AI Error", description: "Could not explain topic." });
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async () => {
    if (!result) return;
    setVoicing(true);
    try {
      const response = await voiceStudio({ text: result.explanation, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for this explanation.",
      });
    } finally {
      setVoicing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-page-in">
      <section className="text-center space-y-4 bg-primary rounded-3xl p-12 text-primary-foreground overflow-hidden relative shadow-2xl shadow-primary/20">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <GraduationCap size={120} />
        </div>
        <h1 className="text-4xl font-headline font-bold">AI Concept Explainer</h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Complex topics simplified in your preferred language.
        </p>
        
        <div className="max-w-lg mx-auto pt-6 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="e.g., Photosynthesis, Stocks..."
                className="bg-white text-foreground pl-10 h-12 rounded-xl focus:ring-accent"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleExplain()}
              />
            </div>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 shadow-lg shadow-accent/20 font-bold rounded-xl" onClick={handleExplain} disabled={loading || !topic.trim()}>
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Explain"}
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-2">
            <Globe className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70">Language:</span>
            <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
              <SelectTrigger className="w-[120px] h-8 bg-white/20 border-none text-white font-bold rounded-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {loading && (
        <div className="grid gap-4">
          <Card className="animate-pulse bg-white/40 border-none">
            <CardHeader><div className="h-6 w-1/3 bg-slate-200 rounded"></div></CardHeader>
            <CardContent className="space-y-3">
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
            </CardContent>
          </Card>
        </div>
      )}

      {result && !loading && (
        <Card className="animate-in fade-in zoom-in-95 duration-500 border-none shadow-2xl bg-white overflow-hidden">
          <CardHeader className="border-b flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-3 text-2xl font-headline">
              <Lightbulb className="h-6 w-6 text-accent fill-accent/20" />
              {topic} ({language})
            </CardTitle>
            <Button 
              variant="outline" 
              className="gap-2 font-bold border-accent/20 text-accent-foreground" 
              onClick={handleReadAloud}
              disabled={voicing}
            >
              {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
              Listen
            </Button>
          </CardHeader>
          <CardContent className="p-8 prose prose-blue lg:prose-xl max-w-none">
            <div className="whitespace-pre-wrap leading-relaxed text-slate-700">
              {result.explanation}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
