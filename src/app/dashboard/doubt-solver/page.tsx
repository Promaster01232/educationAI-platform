
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { aiDoubtSolver, DoubtSolverOutput } from "@/ai/flows/ai-doubt-solver-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  ChevronLeft,
  Camera,
  Image as ImageIcon,
  CheckCircle2,
  LineChart,
  BrainCircuit,
  PlusCircle,
  Book,
  BookOpen,
  Zap,
  Activity,
  Box
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";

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
  const isMath = cat === 'math';
  const isPhysics = cat === 'physics';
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
  const [lastSolution, setLastSolution] = useState<DoubtSolverOutput | null>(null);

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
      setLastSolution(response);
      setInput("");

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

  // Specialized Math Solver UI
  if (isMath) {
    return (
      <div className="max-w-7xl mx-auto space-y-6 animate-page-in pb-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Bot size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-headline font-bold">AI Math Solver</h1>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Powered by Pathshala AI</p>
            </div>
          </div>
          {lastSolution && (
            <Badge className="bg-emerald-500 text-white border-none h-8 px-4 font-bold animate-in zoom-in">
              <CheckCircle2 size={14} className="mr-2" /> Solved
            </Badge>
          )}
        </header>

        <div className="grid lg:grid-cols-[450px_1fr] gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Input Panel</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="relative">
                  <textarea 
                    placeholder="Enter your problem or equation..."
                    className="w-full min-h-[150px] p-4 rounded-2xl bg-slate-50 border border-slate-100 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 border-primary/20 text-primary hover:bg-primary/5">
                    <Camera size={18} /> Upload Photo
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 border-emerald-200 text-emerald-600 hover:bg-emerald-50">
                    <Mic size={18} /> Voice Input
                  </Button>
                </div>

                <Button 
                  className="w-full h-14 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 gap-2"
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                  {loading ? "Calculating..." : "Solve Problem"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Solution Panel */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[600px] flex flex-col">
              <CardHeader className="border-b bg-primary/5 flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BrainCircuit className="text-primary" /> Step-Step Solution
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <Select value={language} onValueChange={(val: any) => setLanguage(val)}>
                    <SelectTrigger className="h-8 w-[100px] border-none bg-slate-100 rounded-full font-bold text-[11px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="p-8 flex-1">
                {!lastSolution && !loading ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
                    <Bot size={80} strokeWidth={1} />
                    <p className="text-xl font-medium">Input a problem to see the magic.</p>
                  </div>
                ) : loading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-6">
                    <div className="relative">
                      <div className="h-24 w-24 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                      <Bot size={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary" />
                    </div>
                    <p className="font-bold text-slate-400 animate-pulse uppercase tracking-widest text-xs">AI Reasoning in progress...</p>
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="prose prose-slate max-w-none">
                      <div className="whitespace-pre-wrap leading-relaxed text-slate-700 text-lg font-medium bg-slate-50/50 p-8 rounded-3xl border border-slate-100 shadow-inner">
                        {lastSolution?.solution}
                      </div>
                    </div>

                    {lastSolution?.explanation && (
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                          <Bot size={16} /> Teacher's Insight
                        </h4>
                        <p className="italic text-slate-500 bg-slate-50 p-6 rounded-2xl border-l-4 border-primary leading-relaxed">
                          "{lastSolution.explanation}"
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3 pt-6">
                      <Button variant="secondary" className="rounded-xl font-bold gap-2">
                        <LineChart size={16} /> View Graph
                      </Button>
                      <Button variant="outline" className="rounded-xl font-bold">
                        Explain Step 4
                      </Button>
                      <Button variant="outline" className="rounded-xl font-bold">
                        Practice Similar Problems
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Specialized Physics Solver UI
  if (isPhysics) {
    return (
      <div className="max-w-7xl mx-auto space-y-6 animate-page-in pb-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <Zap size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-headline font-bold">AI Physics Solver</h1>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Advanced Logical Reasoning</p>
            </div>
          </div>
          <Badge className="bg-emerald-500 text-white border-none h-8 px-4 font-bold">
            <CheckCircle2 size={14} className="mr-2" /> Solved
          </Badge>
        </header>

        <div className="grid lg:grid-cols-[480px_1fr] gap-8">
          {/* Physics Input Panel */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Input Panel</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="relative">
                  <textarea 
                    placeholder="Describe your physics problem (e.g. A block slides down a frictionless incline...)"
                    className="w-full min-h-[120px] p-4 rounded-2xl bg-slate-50 border border-slate-100 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all resize-none"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="default" className="h-12 rounded-xl font-bold gap-2 bg-blue-600 hover:bg-blue-700 shadow-md">
                    <Camera size={18} /> Upload Photo
                  </Button>
                  <Button variant="default" className="h-12 rounded-xl font-bold gap-2 bg-emerald-500 hover:bg-emerald-600 shadow-md">
                    <Mic size={18} /> Voice Input
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
                    <BookOpen size={18} /> Physics Formulas
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
                    <Activity size={18} /> Physics Constants
                  </Button>
                </div>

                <div className="mt-4 p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-center min-h-[250px] relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Inclined Plane SVG Diagram Placeholder */}
                  <svg width="200" height="150" viewBox="0 0 200 150" className="relative z-10 drop-shadow-sm">
                    <path d="M 20 130 L 180 130 L 180 30 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                    <rect x="80" y="70" width="30" height="20" transform="rotate(-32 95 80)" fill="gray" stroke="currentColor" strokeWidth="1" />
                    <text x="40" y="100" fontSize="12" fill="currentColor">x</text>
                    <text x="100" y="60" fontSize="12" fill="currentColor">x)</text>
                    <line x1="95" y1="80" x2="95" y2="40" stroke="currentColor" strokeWidth="1" markerEnd="url(#arrow)" />
                    <line x1="95" y1="80" x2="135" y2="80" stroke="currentColor" strokeWidth="1" markerEnd="url(#arrow)" />
                  </svg>
                </div>

                <Button 
                  className="w-full h-14 rounded-2xl font-bold text-lg shadow-xl shadow-blue-600/20 gap-2 bg-blue-600"
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                  {loading ? "Analyzing Forces..." : "Calculate Solution"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Physics Solution Panel */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[650px] flex flex-col">
              <CardHeader className="border-b bg-blue-50/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BrainCircuit className="text-blue-600" /> Step-Step Solution
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 flex-1">
                {!lastSolution && !loading ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
                    <Box size={80} strokeWidth={1} />
                    <p className="text-xl font-medium">Ready to solve physics problems.</p>
                  </div>
                ) : loading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-6">
                    <div className="relative">
                      <div className="h-24 w-24 border-4 border-blue-600/10 border-t-blue-600 rounded-full animate-spin" />
                      <Zap size={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" />
                    </div>
                    <p className="font-bold text-slate-400 animate-pulse uppercase tracking-widest text-xs">AI Calculating Physics...</p>
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-6 text-slate-700">
                      <div className="space-y-2">
                        <p className="font-bold text-sm uppercase tracking-widest text-blue-600">1. Problem Analysis:</p>
                        <p className="text-lg font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                          {messages[messages.length - 2]?.content}
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <p className="font-bold text-sm uppercase tracking-widest text-blue-600">2. Given Data & Forces:</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 text-sm font-bold text-blue-800">Mass (m) = ? kg</div>
                          <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 text-sm font-bold text-blue-800">Gravity (g) = 9.8 m/s²</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="font-bold text-sm uppercase tracking-widest text-blue-600">3. Mathematical Derivation:</p>
                        <div className="whitespace-pre-wrap leading-relaxed font-mono bg-slate-900 text-emerald-400 p-6 rounded-2xl shadow-inner text-sm">
                          {lastSolution?.solution}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="font-bold text-sm uppercase tracking-widest text-blue-600">4. Final Verification:</p>
                        <p className="italic text-slate-500 border-l-4 border-blue-600 pl-4 py-2">
                          "{lastSolution?.explanation}"
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-6 border-t">
                      <Button variant="secondary" className="rounded-xl font-bold gap-2">
                        <LineChart size={16} /> View Graph
                      </Button>
                      <Button variant="outline" className="rounded-xl font-bold">
                        Explain Step 3
                      </Button>
                      <Button variant="outline" className="rounded-xl font-bold">
                        Practice Similar Problems
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Standard Doubt Solver UI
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
              <ImageIcon size={20} />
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
