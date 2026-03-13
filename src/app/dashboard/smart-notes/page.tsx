"use client";

import { useState } from "react";
import { smartNotesGenerator, SmartNotesGeneratorOutput } from "@/ai/flows/smart-notes-generator-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, PenTool, FileText, Copy, Check, Volume2, Globe, Sparkles, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SmartNotesPage() {
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [result, setResult] = useState<SmartNotesGeneratorOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await smartNotesGenerator({ text_content: content, language });
      setResult(response);
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Failed to synthesize notes. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async () => {
    if (!result) return;
    setVoicing(true);
    try {
      const response = await voiceStudio({ text: result.notes, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Voice Error", description: "Audio engine unavailable." });
    } finally {
      setVoicing(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.notes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-page-in pb-20">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl animate-float-subtle">
              <BookOpen size={24} />
            </div>
            <h1 className="text-4xl font-headline font-bold">Smart Notes</h1>
          </div>
          <p className="text-muted-foreground text-lg">Instant revision syntheses from any academic text.</p>
        </div>
        <div className="flex items-center gap-3">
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

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Input Panel - No Header */}
        <div className="space-y-6 stagger-1">
          <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden hover-lift">
            <CardContent className="p-8 space-y-8">
              <Textarea
                placeholder="Paste the chapter text or book content here for AI summarization..."
                className="min-h-[450px] leading-relaxed border-slate-50 bg-slate-50/50 rounded-[1.75rem] p-8 text-lg font-medium shadow-inner focus:bg-white focus:outline-none transition-all"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <Button 
                className="w-full h-16 font-bold text-xl shadow-2xl shadow-primary/20 rounded-[1.5rem] gap-3 tap-scale" 
                onClick={handleGenerate} 
                disabled={loading || !content.trim()}
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <PenTool size={22} className="fill-white" />}
                {loading ? "Synthesizing..." : "Generate Smart Notes"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Result Panel - No Header */}
        <div className="space-y-6 stagger-2">
          {loading ? (
            <Card className="h-full border-none rounded-[2.5rem] flex flex-col items-center justify-center p-20 text-center space-y-8 bg-white/50 backdrop-blur shadow-2xl">
              <div className="relative">
                <div className="h-24 w-24 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
                <div className="absolute -inset-4 bg-primary/5 rounded-full animate-pulse-aura" />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-2xl text-slate-800">AI is Synthesizing</h3>
                <p className="text-slate-400 font-medium animate-pulse uppercase tracking-[0.2em] text-[10px]">Filtering key concepts & definitions</p>
              </div>
            </Card>
          ) : result ? (
            <Card className="h-full border-none shadow-2xl bg-white overflow-hidden rounded-[2.5rem] hover-lift">
              <CardContent className="p-10 md:p-14 space-y-10">
                <div className="flex items-center justify-between border-b border-slate-50 pb-8">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <h2 className="text-xl font-bold">Revision Summary</h2>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimized for {language}</p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" size="sm" className="h-10 px-4 rounded-full font-bold text-xs text-primary hover:bg-primary/5 tap-scale" onClick={handleReadAloud} disabled={voicing}>
                      {voicing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 size={16} />}
                      Listen
                    </Button>
                    <Button variant="outline" size="sm" onClick={copyToClipboard} className="h-10 px-4 rounded-full font-bold text-xs border-slate-200 tap-scale">
                      {copied ? <Check size={14} className="text-green-500 mr-2" /> : <Copy size={14} className="mr-2" />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                  </div>
                </div>
                <div className="whitespace-pre-wrap text-lg leading-[1.8] p-10 bg-primary/[0.02] border border-primary/5 rounded-[2rem] text-slate-700 font-medium shadow-inner animate-in fade-in zoom-in-95 duration-700">
                  {result.notes}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full border-4 border-dashed rounded-[3rem] flex flex-col items-center justify-center p-20 text-center space-y-6 text-muted-foreground bg-white/20 transition-all opacity-50 group hover:opacity-100">
              <div className="h-24 w-24 rounded-full bg-white flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Sparkles size={48} className="text-slate-200" />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-2xl">Note Canvas Ready</h3>
                <p className="text-slate-400 max-w-xs mx-auto">Paste textbook content on the left to generate summarized study sheets instantly.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}