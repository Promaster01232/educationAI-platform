
"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Sparkles, Copy, FileText, Languages, History, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

function WritingContent() {
  const searchParams = useSearchParams();
  const initialTool = searchParams.get("tool") || "essay";
  const [tool, setTool] = useState(initialTool);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Sync state with URL params when they change
  useEffect(() => {
    const currentTool = searchParams.get("tool");
    if (currentTool) {
      setTool(currentTool);
    }
  }, [searchParams]);

  const handleGenerate = () => {
    setLoading(true);
    // Simulate AI generation
    setTimeout(() => {
      setLoading(false);
    }, 2000);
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
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <History className="h-4 w-4" /> History
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <FileText className="h-4 w-4" /> Templates
          </Button>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_350px] gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg">Drafting Area</CardTitle>
              <CardDescription>Enter your prompt or text below to generate content.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Tool</label>
                  <Select value={tool} onValueChange={setTool}>
                    <SelectTrigger className="bg-white/5 border-white/10">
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
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tone</label>
                  <Select defaultValue="academic">
                    <SelectTrigger className="bg-white/5 border-white/10">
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
                className="min-h-[300px] bg-white/5 border-white/10 focus-visible:ring-primary/50 text-lg leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <Button onClick={handleGenerate} className="w-full h-12 font-bold shadow-lg shadow-primary/20" disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? "Generating..." : `Generate ${tool === "grammar" ? "Check" : "with AI"}`}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-primary/5">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest text-primary">AI Writer Pro</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-background/50 border border-white/5 text-xs text-muted-foreground">
                AI Writing tools help you structure your thoughts and improve your vocabulary.
              </div>
              <div className="grid gap-2">
                <p className="text-xs font-bold">Recommended Topics:</p>
                <Button variant="ghost" className="justify-start text-xs h-8 hover:bg-white/5" onClick={() => setContent("Science in Everyday Life")}>Science in Everyday Life</Button>
                <Button variant="ghost" className="justify-start text-xs h-8 hover:bg-white/5" onClick={() => setContent("The Future of AI")}>The Future of AI</Button>
                <Button variant="ghost" className="justify-start text-xs h-8 hover:bg-white/5" onClick={() => setContent("Climate Change Impact")}>Climate Change Impact</Button>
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
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
      <WritingContent />
    </Suspense>
  );
}
