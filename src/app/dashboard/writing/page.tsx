
"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Sparkles, Copy, FileText, History, Loader2, Check, Volume2, Globe } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { writingAssistant } from "@/ai/flows/ai-writing-assistant-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";

function WritingContent() {
  const searchParams = useSearchParams();
  const initialTool = searchParams.get("tool") || "essay";
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();
  
  const [tool, setTool] = useState(initialTool);
  const [tone, setTone] = useState("academic");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const currentTool = searchParams.get("tool");
    if (currentTool) {
      setTool(currentTool);
    }
  }, [searchParams]);

  const handleGenerate = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const response = await writingAssistant({
        tool: tool as any,
        content,
        tone,
        language
      });
      setResult(response.result);

      // Log AI Activity
      if (db && user?.uid) {
        const activityRef = collection(db, "users", user.uid, "activity");
        addDocumentNonBlocking(activityRef, {
          type: 'writing-assistant',
          title: `AI ${tool.charAt(0).toUpperCase() + tool.slice(1)} Created`,
          description: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
          timestamp: new Date().toISOString(),
          language: language,
          tone: tone
        });
      }

    } catch (err) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "AI was unable to process your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async () => {
    if (!result) return;
    setVoicing(true);
    try {
      const response = await voiceStudio({ text: result, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for this piece.",
      });
    } finally {
      setVoicing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-page-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <PenTool className="text-primary" /> AI Writing Tools
          </h1>
          <p className="text-muted-foreground">Professional AI assistance in Hindi & English.</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none shadow-xl bg-white">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-6">
              <CardTitle className="text-lg">Drafting Area</CardTitle>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                  <SelectTrigger className="w-[110px] h-9 text-[11px] font-bold border-none bg-slate-100 rounded-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Select Tool</label>
                  <Select value={tool} onValueChange={setTool}>
                    <SelectTrigger className="bg-slate-50 border-slate-200 h-11 rounded-xl">
                      <SelectValue placeholder="Choose tool" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="essay">AI Essay Writer</SelectItem>
                      <SelectItem value="paragraph">AI Paragraph Writer</SelectItem>
                      <SelectItem value="story">AI Story Writer</SelectItem>
                      <SelectItem value="summary">AI Summary Maker</SelectItem>
                      <SelectItem value="grammar">AI Grammar Checker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Tone</label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="bg-slate-50 border-slate-200 h-11 rounded-xl">
                      <SelectValue placeholder="Choose tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="creative">Creative</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Textarea
                placeholder={tool === "grammar" ? "Paste text to check grammar..." : "Describe what you want the AI to write..."}
                className="min-h-[250px] bg-slate-50/50 border-slate-100 rounded-2xl p-5 text-lg leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <Button onClick={handleGenerate} className="w-full h-14 font-bold text-lg shadow-xl shadow-primary/20 rounded-xl" disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Sparkles className="mr-2 h-5 w-5" />}
                {loading ? "Generating..." : `Generate (${language})`}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <Card className="animate-in fade-in slide-in-from-top-4 duration-500 border-none bg-white shadow-2xl overflow-hidden rounded-[2rem]">
              <CardHeader className="flex flex-row items-center justify-between border-b bg-primary/[0.02] p-8">
                <div className="flex items-center gap-6">
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <FileText className="h-4 w-4" /> AI Draft ({language})
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 font-bold text-xs" 
                    onClick={handleReadAloud}
                    disabled={voicing}
                  >
                    {voicing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                    Listen
                  </Button>
                </div>
                <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 font-bold text-xs h-9 rounded-xl">
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  Copy Result
                </Button>
              </CardHeader>
              <CardContent className="p-10">
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-xl font-medium">
                  {result}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-xl bg-primary/5 rounded-[2rem]">
            <CardHeader><CardTitle className="text-sm uppercase tracking-widest text-primary">Writing Tips</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                Switch to Hindi for creative storytelling or local language summaries!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function AIWritingPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
      <WritingContent />
    </Suspense>
  );
}
