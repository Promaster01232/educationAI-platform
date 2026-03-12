
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Languages, GraduationCap, ArrowRightLeft, Sparkles, BookCheck, Loader2, Copy, Check, Volume2 } from "lucide-react";
import { translateLanguage } from "@/ai/flows/ai-language-translator-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AILanguagePage() {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [from, setFrom] = useState("English");
  const [to, setTo] = useState("Hindi");
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const response = await translateLanguage({ text, from, to });
      setResult(response.translation);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Translation Error",
        description: "Could not translate text. Please try again.",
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
        description: "Could not generate voice for this translation.",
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

  const swapLanguages = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-page-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Globe className="text-blue-400" /> Language Tools
          </h1>
          <p className="text-muted-foreground">AI Translator, Vocabulary Builder, and Pronunciation Coach.</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none bg-white shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 pb-6">
              <div className="flex items-center gap-4">
                <Select value={from} onValueChange={setFrom}>
                  <SelectTrigger className="w-[140px] h-10 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["English", "Hindi", "French", "Spanish", "German", "Japanese"].map(l => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Button variant="ghost" size="icon" onClick={swapLanguages} className="h-9 w-9 text-primary hover:bg-primary/10 rounded-full">
                  <ArrowRightLeft className="h-4 w-4" />
                </Button>

                <Select value={to} onValueChange={setTo}>
                  <SelectTrigger className="w-[140px] h-10 border-slate-200 font-bold text-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["English", "Hindi", "French", "Spanish", "German", "Japanese"].map(l => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button size="sm" variant="outline" className="gap-2 h-9 border-slate-200 text-xs font-bold uppercase tracking-tighter">
                <Sparkles className="h-3 w-3 text-primary" /> Auto-Detect
              </Button>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="grid gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Input Text</label>
                  <Textarea 
                    placeholder="Enter word, phrase or paragraph..."
                    className="min-h-[150px] bg-slate-50/50 border-slate-200 text-lg p-4 focus-visible:ring-primary/30"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </div>
                
                {result && (
                  <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary">AI Translation</label>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 px-2 text-[10px] font-bold gap-1.5" 
                          onClick={handleReadAloud}
                          disabled={voicing}
                        >
                          {voicing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                          Listen
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" onClick={handleCopy} className="h-7 px-2 text-[10px] font-bold gap-1.5">
                        {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                        {copied ? "Copied" : "Copy"}
                      </Button>
                    </div>
                    <div className="min-h-[150px] bg-primary/[0.03] border border-primary/10 rounded-xl p-5 text-xl font-medium text-slate-800 leading-relaxed shadow-inner">
                      {result}
                    </div>
                  </div>
                )}
              </div>
              <Button 
                className="w-full h-14 font-bold text-lg shadow-xl shadow-primary/20 transition-all hover-lift active:scale-95" 
                onClick={handleTranslate}
                disabled={loading || !text.trim()}
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Translate Now"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-white shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BookCheck className="text-blue-400 h-5 w-5" /> Word of the Day
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-100/50 text-center space-y-1">
                <p className="text-2xl font-bold text-primary">Eloquent</p>
                <p className="text-xs text-muted-foreground italic mt-1">/ˈeləkwənt/</p>
                <div className="h-px bg-blue-100 w-12 mx-auto my-4" />
                <p className="text-sm leading-relaxed text-slate-600">Fluent or persuasive in speaking or writing.</p>
                <Button variant="outline" className="text-xs font-bold text-primary mt-6 h-9 rounded-xl border-primary/20 hover:bg-primary/5">
                  Add to My Vocab
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-accent/5 shadow-xl hover-lift">
            <CardHeader>
              <CardTitle className="text-lg">Pronunciation Coach</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-4 shadow-sm">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold">Accent Training</p>
                  <p className="text-[10px] text-muted-foreground">Master {to} pronunciation with AI.</p>
                </div>
              </div>
              <Button className="w-full mt-4 h-11 font-bold" variant="outline" onClick={() => toast({ title: "Module Loading", description: "Preparing your pronunciation coach..." })}>
                Start Training
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
