
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { aiDoubtSolver, DoubtSolverOutput } from "@/ai/flows/ai-doubt-solver-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Loader2, 
  Send, 
  Volume2, 
  Globe, 
  Paperclip, 
  Mic, 
  MoreHorizontal,
  Bot,
  User as UserIcon,
  ChevronLeft
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'solution';
  explanation?: string;
  timestamp: Date;
};

function DoubtSolverContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") || "general";
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const subjectName = cat === 'math' ? 'Mathematics' : 
                      cat === 'physics' ? 'Physics' : 
                      cat === 'chemistry' ? 'Chemistry' : 
                      cat === 'biology' ? 'Biology' : 
                      cat === 'history' ? 'History' : 
                      cat === 'geography' ? 'Geography' :
                      cat === 'economics' ? 'Economics' : 'Academic';

  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: `Hi! I'm your ${subjectName} Tutor. How can I help you learn today?`,
        timestamp: new Date()
      }
    ]);
  }, [subjectName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await aiDoubtSolver({ 
        questionText: `[Subject: ${subjectName}] ${input}`,
        language 
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.solution,
        explanation: response.explanation,
        type: 'solution',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

      // Log AI Activity
      if (db && user?.uid) {
        const activityRef = collection(db, "users", user.uid, "activity");
        addDocumentNonBlocking(activityRef, {
          type: 'doubt-solver',
          title: `Doubt Solved (${subjectName})`,
          description: input.substring(0, 50) + (input.length > 50 ? '...' : ''),
          timestamp: new Date().toISOString(),
          subject: subjectName,
          language: language
        });
      }

    } catch (err) {
      toast({
        variant: "destructive",
        title: "Tutor Unavailable",
        description: "I'm having trouble connecting right now. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async (text: string, id: string) => {
    setVoicing(id);
    try {
      const response = await voiceStudio({ text, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice audio.",
      });
    } finally {
      setVoicing(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col animate-page-in">
      {/* Header */}
      <Card className="rounded-t-[2.5rem] rounded-b-none border-none bg-white/80 backdrop-blur-md shadow-sm">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
              <Bot size={28} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Chatting with:</p>
              <h2 className="text-sm font-bold text-slate-900 leading-tight">PATHSHALA AI Tutor</h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200">
              <Globe className="h-3.5 w-3.5 text-primary" />
              <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                <SelectTrigger className="h-5 w-[80px] border-none bg-transparent p-0 text-[11px] font-bold focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400">
              <MoreHorizontal size={20} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-slate-50/50 to-white/50 scrollbar-hide"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-end gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <Avatar className="h-9 w-9 border shadow-sm shrink-0">
              {msg.role === 'user' ? (
                <>
                  <AvatarImage src={user?.photoURL || ""} />
                  <AvatarFallback className="bg-primary text-white"><UserIcon size={16} /></AvatarFallback>
                </>
              ) : (
                <div className="h-full w-full bg-emerald-500 flex items-center justify-center text-white">
                  <Bot size={18} />
                </div>
              )}
            </Avatar>
            
            <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`p-4 rounded-3xl shadow-sm text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-white border text-slate-700 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                
                {msg.type === 'solution' && msg.explanation && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">Teacher's Explanation:</p>
                    <p className="text-xs italic text-slate-500 bg-slate-50 p-3 rounded-2xl">{msg.explanation}</p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2 px-1">
                <span className="text-[9px] text-muted-foreground font-medium">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === 'assistant' && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 text-slate-400 hover:text-primary"
                    onClick={() => handleReadAloud(msg.content, msg.id)}
                    disabled={voicing === msg.id}
                  >
                    {voicing === msg.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-end gap-3 flex-row animate-in fade-in slide-in-from-bottom-2">
            <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
              <Bot size={18} />
            </div>
            <div className="bg-white border p-4 rounded-3xl rounded-bl-none shadow-sm flex items-center gap-2">
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce" />
                <div className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <Card className="rounded-b-[2.5rem] rounded-t-none border-none bg-white shadow-2xl relative z-10">
        <CardContent className="p-4 pt-2">
          <div className="flex items-center gap-2 bg-slate-50 rounded-[2rem] p-2 pr-3 border border-slate-100 shadow-inner group focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary transition-colors">
              <Paperclip size={20} />
            </Button>
            <input 
              placeholder="Type your question here..."
              className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium text-slate-800 placeholder:text-slate-300 px-2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary transition-colors">
              <Mic size={20} />
            </Button>
            <Button 
              size="icon" 
              className={`h-10 w-10 rounded-full shadow-lg transition-all ${
                input.trim() ? 'bg-primary text-white shadow-primary/30 scale-100' : 'bg-slate-200 text-slate-400 scale-90'
              }`}
              onClick={handleSend}
              disabled={loading || !input.trim()}
            >
              <Send size={18} className={input.trim() ? 'animate-in zoom-in' : ''} />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DoubtSolverPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <DoubtSolverContent />
    </Suspense>
  );
}
