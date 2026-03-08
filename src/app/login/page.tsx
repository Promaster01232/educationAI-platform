"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Mail, Lock, ChevronLeft, Sparkles, BrainCircuit, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    
    try {
      await initiateEmailSignIn(auth, email, password);
    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Invalid credentials. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Dynamic Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: `url('https://picsum.photos/seed/pathshala_lib/1920/1080')` }}
        data-ai-hint="futuristic library sunset"
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      {/* Holographic Nodes & Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse delay-700" />
        
        {/* Floating Hologram Icons */}
        <div className="absolute top-[15%] left-[10%] animate-bounce delay-100 opacity-40">
           <Activity className="text-cyan-400 h-12 w-12" />
        </div>
        <div className="absolute top-[25%] right-[15%] animate-pulse opacity-40">
           <BrainCircuit className="text-primary h-16 w-16" />
        </div>
      </div>
      
      <div className="w-full max-w-lg relative z-10 space-y-8 flex flex-col items-center">
        {/* Branding Header */}
        <div className="text-center space-y-2 animate-in fade-in slide-in-from-top-8 duration-1000">
          <h1 className="text-6xl font-headline font-bold text-white tracking-tighter">PATHSHALA</h1>
          <p className="text-cyan-400 font-medium tracking-widest text-sm uppercase">Your AI Learning Partner</p>
        </div>

        <Card className="glass-card bg-black/40 border-cyan-500/30 w-full rounded-[2.5rem] shadow-[0_0_50px_rgba(6,182,212,0.2)] animate-in fade-in zoom-in-95 duration-700">
          <CardContent className="p-8 md:p-12 space-y-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                {/* Email Input */}
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-cyan-400/70 group-focus-within:text-cyan-400 transition-colors">
                    <Mail size={18} />
                  </div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 bg-white/10 border-white/20 text-white pl-14 pr-14 rounded-full focus:ring-cyan-500/50 focus:border-cyan-500 transition-all text-lg placeholder:text-white/40"
                    required
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400/30">
                     <Sparkles size={16} />
                  </div>
                </div>

                {/* Password Input */}
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-cyan-400/70 group-focus-within:text-cyan-400 transition-colors">
                    <Lock size={18} />
                  </div>
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 bg-white/10 border-white/20 text-white pl-14 pr-14 rounded-full focus:ring-cyan-500/50 focus:border-cyan-500 transition-all text-lg placeholder:text-white/40"
                    required
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400/30">
                     <Lock size={16} />
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center justify-between text-xs px-2">
                <Link href="#" className="text-white/60 hover:text-cyan-400 transition-colors uppercase font-bold tracking-widest">Forgot Password?</Link>
                <Link href="/signup" className="text-white/60 hover:text-cyan-400 transition-colors uppercase font-bold tracking-widest">Sign Up</Link>
              </div>

              {/* Futuristic Circular Log In Button */}
              <div className="flex justify-center pt-4">
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="h-24 w-24 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-sm uppercase tracking-tighter flex flex-col items-center justify-center gap-1 shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] transition-all duration-300 transform active:scale-90"
                >
                  {isLoading ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <>
                      <div className="h-1 w-4 bg-white/50 rounded-full mb-1 animate-bounce" />
                      LOG IN
                    </>
                  )}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
        
        {/* Navigation Back */}
        <Link 
          href="/" 
          className="inline-flex items-center text-xs text-white/40 hover:text-cyan-400 transition-colors gap-2 uppercase font-bold tracking-widest animate-in fade-in duration-1000 delay-500"
        >
          <ChevronLeft size={16} />
          Back to Terminal
        </Link>
      </div>

      {/* AI Bot Visual Asset (Mascot) */}
      <div className="absolute bottom-10 left-10 hidden xl:block animate-in fade-in slide-in-from-left-20 duration-1000 delay-700">
        <div className="relative group">
          <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full scale-150 group-hover:bg-cyan-500/40 transition-all" />
          <img 
            src="https://picsum.photos/seed/aistudentbot/200/200" 
            alt="AI Bot" 
            className="w-48 h-48 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]" 
            data-ai-hint="cute robot assistant"
          />
        </div>
      </div>
    </div>
  );
}
