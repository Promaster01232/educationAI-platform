"use client";

import { useState } from "react";
import { smartNotesGenerator, SmartNotesGeneratorOutput } from "@/ai/flows/smart-notes-generator-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, PenTool, FileText, Copy, Check, Volume2, Globe } from "lucide-react";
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
      toast({ variant: "destructive", title: "Error", description: "Could not generate notes." });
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
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for these notes.",
      });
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
    <div className="max-w-5xl mx-auto space-y-8 animate-page-in">
      <section className="space-y-2">
        <h1 className="text-3xl font-headline font-bold">Smart Notes Generator</h1>
        <p className="text-muted-foreground">Paste chapter content to generate concise revision notes in your chosen language.</p>
      </section>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Card className="border-none shadow-xl bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-lg">Input Content</CardTitle>
                <CardDescription>Enter the text for summarization.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                  <SelectTrigger className="w-[110px] h-8 text-[11px] font-bold bg-slate-100 border-none rounded-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste book text here..."
                className="min-h-[400px] leading-relaxed border-slate-100 bg-slate-50/50"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </CardContent>
            <CardContent className="pt-0">
              <Button className="w-full h-12 font-bold shadow-xl shadow-primary/20 rounded-xl" onClick={handleGenerate} disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <PenTool className="h-5 w-5 mr-2" />}
                Generate Smart Notes
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {loading ? (
            <Card className="h-full border-dashed flex flex-col items-center justify-center p-12 text-center space-y-4 bg-white/50">
              <div className="h-16 w-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <h3 className="font-bold text-lg">AI is processing...</h3>
            </Card>
          ) : result ? (
            <Card className="h-full border-primary/30 shadow-2xl bg-white overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b bg-slate-50/50">
                <div className="flex flex-col">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" /> Revision Notes ({language})
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 h-7 px-2 text-[10px] font-bold mt-2" 
                    onClick={handleReadAloud}
                    disabled={voicing}
                  >
                    {voicing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                    Listen
                  </Button>
                </div>
                <Button variant="outline" size="sm" onClick={copyToClipboard} className="rounded-lg">
                  {copied ? <Check className="h-4 w-4 text-green-500 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </CardHeader>
              <CardContent className="p-6">
                <div className="whitespace-pre-wrap text-sm leading-relaxed p-6 bg-primary/[0.02] border border-primary/5 rounded-2xl text-slate-700 font-medium">
                  {result.notes}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-12 text-center space-y-4 text-muted-foreground opacity-30">
              <FileText size={64} />
              <h3 className="font-bold text-lg">Your notes will appear here</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
