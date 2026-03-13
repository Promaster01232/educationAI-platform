"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Sparkles, Copy, FileText, Loader2, Check, Volume2, Globe, Zap, RotateCcw } from "lucide-react";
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
    if (currentTool) setTool(currentTool);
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
      toast({ variant: "destructive", title: "Generation Failed", description: "The AI writer is resting. Try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-page-in pb-20">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl">
              <PenTool size={24} />
            </div>
            <h1 className="text-4xl font-headline font-bold">Writing Studio</h1>
          </div>
          <p className="text-muted-foreground text-lg">Professional AI-assisted drafting in Hindi & English.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => setContent("")} className="rounded-full h-10 px-5 gap-2 font-bold text-xs text-slate-400">
            <RotateCcw size={14} /> Clear Canvas
          </Button>
          <div className="flex items-center gap-2 bg-white px-4 h-10 rounded-full border border-slate-100 shadow-sm">
            <Globe size={14} className="text-primary" />
            <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
              <SelectTrigger className="border-none bg-transparent h-auto p-0 focus:ring-0 text-[11px] font-bold w-[80px]">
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

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <div className="space-y-8 stagger-1">
          <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden hover-lift transition-all">
            <CardContent className="p-10 space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 px-1">Studio Tool</label>
                  <Select value={tool} onValueChange={setTool}>
                    <SelectTrigger className="bg-slate-50/50 border-slate-100 h-14 rounded-2xl font-bold shadow-inner">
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
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 px-1">Writer Tone</label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="bg-slate-50/50 border-slate-100 h-14 rounded-2xl font-bold shadow-inner">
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
                placeholder={tool === "grammar" ? "Paste the text you want to refine..." : "Describe the topic or plot you want the AI to write about..."}
                className="min-h-[350px] bg-slate-50/50 border-slate-100 rounded-[2rem] p-8 text-xl leading-relaxed shadow-inner transition-all focus:bg-white"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <Button onClick={handleGenerate} className="w-full h-16 rounded-[1.5rem] font-bold text-xl shadow-2xl shadow-primary/20 gap-3 tap-scale" disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Sparkles size={24} className="fill-white" />}
                {loading ? "Composing..." : `Generate Content`}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <Card className="animate-in fade-in slide-in-from-bottom-8 duration-1000 border-none bg-white shadow-2xl overflow-hidden rounded-[3rem] hover-lift">
              <CardContent className="p-12 md:p-16 space-y-8">
                <div className="flex items-center justify-between border-b border-slate-50 pb-8">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <FileText size={20} />
                    </div>
                    <h2 className="text-xl font-bold">AI Generated Draft ({language})</h2>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 font-bold text-xs h-10 px-6 rounded-full border-slate-200 tap-scale">
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy Draft"}
                  </Button>
                </div>
                <div className="whitespace-pre-wrap text-slate-700 leading-[1.8] text-2xl font-medium tracking-tight">
                  {result}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-8 stagger-2">
          <Card className="border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
              <PenTool size={150} />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                <Zap size={12} className="fill-primary" /> Learning Tip
              </div>
              <h3 className="text-2xl font-bold">Switch to Hindi</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Try switching to Hindi for creative storytelling or local language summaries! Our AI is trained on high-fidelity linguistic data.
              </p>
              <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/5 rounded-xl font-bold h-12">
                Learn More
              </Button>
            </div>
          </Card>

          <Card className="border-none bg-white rounded-[2.5rem] p-10 shadow-xl space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Writer's Toolkit</h4>
            <div className="space-y-4">
              <ToolkitItem icon={<FileText className="text-primary" />} title="Draft Resume" desc="Generate academic profiles." />
              <ToolkitItem icon={<Sparkles className="text-amber-500" />} title="Creative Plot" desc="Expand on simple story ideas." />
              <ToolkitItem icon={<Check className="text-emerald-500" />} title="Grammar Fix" desc="Professional syntax check." />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ToolkitItem({ icon, title, desc }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all cursor-pointer group">
      <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-[10px] text-slate-400 font-medium">{desc}</p>
      </div>
    </div>
  );
}

export default function AIWritingPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>}>
      <WritingContent />
    </Suspense>
  );
}