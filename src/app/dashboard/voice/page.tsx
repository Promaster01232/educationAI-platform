"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Volume2, MessageSquare, AudioLines, Loader2, Play, Square, Library } from "lucide-react";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function AIVoicePage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const handleTutorSession = async (text?: string) => {
    const textToProcess = text || query;
    if (!textToProcess.trim()) return;

    setLoading(true);
    setResult("");
    setAudioUri(null);
    try {
      const response = await voiceStudio({
        text: textToProcess,
        mode: 'tutor'
      });
      setResult(response.response);
      if (response.audioDataUri) {
        setAudioUri(response.audioDataUri);
        // Play the audio
        const audio = new Audio(response.audioDataUri);
        audio.play().catch(e => console.warn("Auto-play blocked by browser", e));
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Tutor Unavailable",
        description: "Could not connect to AI Voice Tutor. Please try again.",
      });
    } finally {
      setLoading(false);
      setIsListening(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      handleTutorSession("Explain the concept of Photosynthesis simply.");
    } else {
      setIsListening(true);
      toast({
        title: "Voice Recognition Active",
        description: "Listening for your question...",
      });
    }
  };

  const playAudio = () => {
    if (audioUri) {
      const audio = new Audio(audioUri);
      audio.play();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-page-in">
      <section className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-headline font-bold flex items-center justify-center gap-3">
          <Mic className="text-primary h-10 w-10" /> AI Voice Studio
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
          Interact with your books and tutors using your voice. Real-time Q&A and vocal explanations.
        </p>
      </section>

      <div className="grid sm:grid-cols-2 gap-6">
        <Card className="glass-card border-none hover-lift bg-white/60">
          <CardHeader>
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
              <MessageSquare />
            </div>
            <CardTitle>AI Voice Tutor</CardTitle>
            <CardDescription>Ask questions out loud and get vocal explanations.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full font-bold h-11" onClick={() => handleTutorSession("I need help understanding Newton's Third Law.")}>Start Conversation</Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-none hover-lift bg-accent/5">
          <CardHeader>
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 text-accent">
              <Volume2 />
            </div>
            <CardTitle>Text-to-Speech</CardTitle>
            <CardDescription>Listen to any chapter or book in professional voices.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full font-bold h-11 gap-2" asChild>
              <Link href="/dashboard/library">
                <Library size={18} /> Choose Book
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none bg-primary/5 p-12 rounded-[3rem] shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
        <div className="flex flex-col items-center justify-center space-y-8 relative z-10">
          <div className={`h-32 w-32 rounded-full border-4 ${isListening ? 'border-primary animate-pulse' : 'border-primary/20'} flex items-center justify-center relative transition-all duration-500`}>
            {isListening && <div className="absolute inset-0 rounded-full animate-ping bg-primary/20" />}
            <AudioLines className={`h-12 w-12 text-primary ${isListening ? 'animate-bounce' : ''}`} />
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">{isListening ? "Listening..." : "Tap to Talk"}</h2>
            <p className="text-muted-foreground italic">
              {result ? `AI: "${result.substring(0, 100)}..."` : 'Try: "Explain Quantum Physics like I\'m 10"'}
            </p>
          </div>

          <Button 
            size="lg" 
            className={`rounded-full h-20 w-20 shadow-2xl transition-all duration-300 tap-scale ${isListening ? 'bg-red-500 hover:bg-red-600 shadow-red-500/40' : 'shadow-primary/50'}`}
            onClick={toggleListening}
            disabled={loading}
          >
            {loading ? <Loader2 className="h-8 w-8 animate-spin" /> : isListening ? <Square className="h-8 w-8 fill-white" /> : <Mic className="h-8 w-8" />}
          </Button>

          {result && !loading && (
            <Card className="max-w-2xl w-full bg-white shadow-xl animate-in zoom-in-95 duration-500">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Volume2 className="h-4 w-4 text-primary" />
                </div>
                <div className="space-y-2 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Tutor Response</p>
                  <p className="text-slate-700 leading-relaxed italic">{result}</p>
                  {audioUri && (
                    <Button variant="ghost" size="sm" className="p-0 text-primary font-bold hover:bg-transparent h-auto" onClick={playAudio}>
                      <Play className="h-3 w-3 mr-1 fill-primary" /> Play Audio
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </Card>
    </div>
  );
}
