
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Languages, GraduationCap, ArrowRightLeft, Sparkles, BookCheck } from "lucide-react";

export default function AILanguagePage() {
  const [text, setText] = useState("");

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Globe className="text-blue-400" /> Language Tools
          </h1>
          <p className="text-muted-foreground">AI Translator, Vocabulary Builder, and Pronunciation Coach.</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_350px] gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" className="h-auto p-2 font-bold flex flex-col items-center">
                  <span className="text-[10px] uppercase text-muted-foreground">From</span>
                  <span>English</span>
                </Button>
                <ArrowRightLeft className="h-4 w-4 text-primary" />
                <Button variant="ghost" className="h-auto p-2 font-bold flex flex-col items-center text-primary">
                  <span className="text-[10px] uppercase text-muted-foreground">To</span>
                  <span>Hindi</span>
                </Button>
              </div>
              <Button size="sm" variant="outline" className="gap-2">
                <Sparkles className="h-3 w-3" /> Auto-Detect
              </Button>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Input Text</label>
                  <Textarea 
                    placeholder="Enter word, phrase or paragraph..."
                    className="min-h-[150px] bg-white/5 border-white/10 text-lg"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">AI Translation</label>
                  <div className="min-h-[150px] bg-primary/5 border border-primary/10 rounded-xl p-4 text-lg">
                    {text ? "AI Translation will appear here..." : ""}
                  </div>
                </div>
              </div>
              <Button className="w-full h-12 font-bold">Translate Now</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BookCheck className="text-blue-400 h-5 w-5" /> Word of the Day
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
                <p className="text-2xl font-bold text-primary">Ephemeral</p>
                <p className="text-[10px] text-muted-foreground italic mt-1">/əˈfem(ə)rəl/</p>
                <p className="text-sm mt-3">Lasting for a very short time.</p>
                <Button variant="ghost" className="text-xs text-primary mt-4 h-8">Add to Vocab List</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-accent/5">
            <CardHeader>
              <CardTitle className="text-lg">Pronunciation Coach</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-xl bg-background/50 border border-white/5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">Practice Session</p>
                  <p className="text-[10px] text-muted-foreground">Improve your accent with AI.</p>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline">Start Training</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
