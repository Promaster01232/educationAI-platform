
"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Sparkles, Copy, FileText, History, Loader2, Check, Volume2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { writingAssistant } from "@/ai/flows/ai-writing-assistant-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { useToast } from "@/hooks/use-toast";

function WritingContent() {
  const searchParams = useSearchParams();
  const initialTool = searchParams.get("tool") || "essay";
  const { toast } = useToast();
  
  const [tool, setTool] = useState(initialTool);
  const [tone, setTone] = useState("academic");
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
      });
      setResult(response.result);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "AI was unable to process your request. Please try again.",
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
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <PenTool className="text-primary" /> AI Writing Tools
          </h1>
          <p className="text-muted-foreground">Professional AI assistance for essays, stories, and grammar.</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg">Drafting Area</CardTitle>
              <CardDescription>Enter your prompt or text below to generate content.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Select Tool</label>
                  <Select value={tool} onValueChange={setTool}>
                    <SelectTrigger className="bg-white/5 border-slate-200">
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
                    <SelectTrigger className="bg-white/5 border-slate-200">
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
                placeholder={tool === "grammar" ? "Paste your text here to check grammar..." : "Describe what you want the AI to write..."}
                className="min-h-[250px] bg-slate-50/50 border-slate-200 focus-visible:ring-primary/50 text-base leading-relaxed p-4"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <Button onClick={handleGenerate} className="w-full h-12 font-bold shadow-lg shadow-primary/20 transition-all hover-lift active:scale-95" disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? "Generating..." : `Generate ${tool === "grammar" ? "Check" : "with AI"}`}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <Card className="animate-in fade-in slide-in-from-top-4 duration-500 border-primary/20 bg-white shadow-xl overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <FileText className="h-4 w-4" /> AI Result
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
                <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-2 font-bold text-xs h-8 px-3">
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy Result"}
                </Button>
              </CardHeader>
              <CardContent className="p-8">
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg font-medium">
                  {result}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-primary/5">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest text-primary">Quick Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-white/80 border border-slate-100 text-xs text-muted-foreground leading-relaxed shadow-sm">
                Select a topic to quickly start drafting your next assignment.
              </div>
              <div className="grid gap-2">
                {[
                  { label: "Science in Everyday Life", prompt: "Write a detailed essay about the importance of science in our daily lives." },
                  { label: "The Future of AI", prompt: "Generate a futuristic story about how AI will change education by 2050." },
                  { label: "Climate Change Impact", prompt: "Summarize the major impacts of climate change on global agriculture." }
                ].map((item) => (
                  <Button 
                    key={item.label}
                    variant="ghost" 
                    className="justify-start text-xs h-auto py-3 px-4 hover:bg-white border border-transparent hover:border-primary/10 transition-all text-left" 
                    onClick={() => setContent(item.prompt)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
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
