
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Volume2, Headphones, Play, MessageSquare, AudioLines } from "lucide-react";

export default function AIVoicePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-headline font-bold flex items-center justify-center gap-3">
          <Mic className="text-primary h-10 w-10" /> AI Voice Studio
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Interact with your books and tutors using your voice. Real-time Q&A and Text-to-Speech tools.
        </p>
      </section>

      <div className="grid sm:grid-cols-2 gap-6">
        <Card className="glass-card border-none hover:bg-white/10 transition-colors cursor-pointer group">
          <CardHeader>
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="text-primary" />
            </div>
            <CardTitle>AI Voice Tutor</CardTitle>
            <CardDescription>Ask questions out loud and get vocal explanations.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Start Conversation</Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-none hover:bg-white/10 transition-colors cursor-pointer group">
          <CardHeader>
            <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Volume2 className="text-accent" />
            </div>
            <CardTitle>Text-to-Speech</CardTitle>
            <CardDescription>Listen to any chapter or book in professional voices.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Choose Book</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-white/5 bg-primary/5 p-8 rounded-[2rem]">
        <div className="flex flex-col items-center justify-center space-y-6 py-12">
          <div className="h-32 w-32 rounded-full border-4 border-primary/20 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full animate-ping bg-primary/10" />
            <AudioLines className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Tap to Talk</h2>
            <p className="text-muted-foreground">Say "Explain Photosynthesis" to begin.</p>
          </div>
          <Button size="lg" className="rounded-full h-16 w-16 shadow-2xl shadow-primary/50">
            <Mic className="h-8 w-8" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
