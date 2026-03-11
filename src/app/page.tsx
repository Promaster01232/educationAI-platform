"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignIn, initiateAnonymousSignIn, initiateGoogleSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Mail, Lock, GraduationCap, Lightbulb, BarChart3, ArrowRight, Brain, Laptop, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function RootPageContent() {
  const [showIntro, setShowIntro] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGuestLoading, setIsGuestLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (searchParams.get("intro") === "false") {
      setShowIntro(false);
    }
  }, [searchParams]);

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

  const handleGuestLogin = async () => {
    setIsGuestLoading(true);
    try {
      await initiateAnonymousSignIn(auth);
    } catch (error: any) {
      setIsGuestLoading(false);
      toast({
        variant: "destructive",
        title: "Guest Access Failed",
        description: error.message || "Could not sign in as guest.",
      });
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await initiateGoogleSignIn(auth);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Sign-In Failed",
        description: error.message || "Could not sign in with Google.",
      });
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="h-12 w-12 bg-primary rounded-xl animate-pulse flex items-center justify-center text-white font-headline text-xl shadow-lg shadow-primary/20">P</div>
        <p className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Initializing...</p>
      </div>
    );
  }

  if (showIntro) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4 font-body overflow-hidden relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] animate-floating" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/5 rounded-full blur-[120px] animate-floating" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </div>

        <div className="max-w-md w-full bg-white/80 backdrop-blur-2xl rounded-[3rem] p-10 md:p-14 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] border border-white/50 text-center relative z-10 animate-in fade-in zoom-in-95 duration-1000">
          <div className="relative h-24 w-24 mx-auto mb-10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-[ping_3s_infinite]" />
            <div className="absolute inset-2 rounded-full border border-primary/10 animate-[ping_4s_infinite]" />
            <div className="h-20 w-20 bg-primary/5 rounded-full flex items-center justify-center relative shadow-inner">
              <div className="relative">
                <Brain className="h-10 w-10 text-orange-500" />
                <GraduationCap className="h-6 w-6 text-primary absolute -top-4 -right-2 transform rotate-12" />
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-12">
            <h1 className="text-4xl font-headline font-bold">
              <span className="text-orange-500">Gyan</span>{" "}
              <span className="text-slate-900">Sarathi</span>
            </h1>
            <div className="space-y-1">
              <p className="text-slate-600 font-medium">Your AI-powered <span className="font-bold">learning companion.</span></p>
              <p className="text-slate-500 text-sm">Personalized guidance, anytime, anywhere.</p>
            </div>
          </div>

          <Button 
            onClick={() => setShowIntro(false)}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-3 group tap-scale transition-all"
          >
            Start Learning Journey
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="mt-16 flex flex-col items-center gap-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Developed by</p>
            <Link 
              href="https://ideasparkweb.com/" 
              target="_blank" 
              className="flex items-center gap-1.5 group/credit hover:opacity-80 transition-opacity"
            >
              <div className="h-5 w-5 bg-primary/10 rounded-md flex items-center justify-center transition-colors group-hover/credit:bg-primary/20">
                <Lightbulb className="h-3 w-3 text-primary" />
              </div>
              <span className="text-primary font-bold text-sm tracking-tight border-b border-transparent group-hover/credit:border-primary transition-all">Idea Spark</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 relative overflow-hidden font-body">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.08),transparent)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-floating" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] animate-floating" style={{ animationDelay: '3s' }} />
      </div>

      <div className="w-full max-w-4xl grid lg:grid-cols-[1fr_0.9fr] gap-0 relative z-10 bg-white/60 backdrop-blur-3xl rounded-[3rem] overflow-hidden border border-white/50 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.1)]">
        <div className="hidden lg:flex flex-col justify-center p-12 space-y-8 relative overflow-hidden group bg-primary/5">
          <div className="absolute inset-0 z-0 opacity-10">
            <img 
              src="https://picsum.photos/seed/pathshala_root_login/800/800" 
              alt="Hero" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              data-ai-hint="student learning futuristic"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />
          </div>

          <div className="relative z-10 space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="flex items-center gap-3 w-fit">
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white font-headline text-xl shadow-lg shadow-primary/30">P</div>
              <span className="font-headline font-bold text-2xl text-slate-900 tracking-tight">Pathshala AI</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-headline font-bold text-slate-900 leading-tight tracking-tighter">
                Unlock Your <br />
                <span className="text-primary flex items-center gap-2">Learning Potential <Sparkles className="h-6 w-6" /></span>
              </h1>
              <p className="text-slate-600 text-base max-w-xs leading-relaxed">
                Empowering the next generation with world-class AI tools and personalized education.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <FeatureItem icon={<GraduationCap className="h-5 w-5" />} text="AI Personalized Tutors" />
              <FeatureItem icon={<Laptop className="h-5 w-5" />} text="Interactive AI Courses" />
              <FeatureItem icon={<BarChart3 className="h-5 w-5" />} text="Real-time Progress Tracker" />
            </div>
          </div>
        </div>

        <div className="bg-white flex flex-col justify-center p-8 lg:p-12 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-headline font-bold text-slate-900 tracking-tight">Welcome Back!</h2>
            <p className="text-sm text-slate-500">Sign in to resume your journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl pl-11 transition-all"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl pl-11 transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Button 
                type="button" 
                variant="link" 
                className="p-0 h-auto text-[10px] font-bold uppercase tracking-widest text-primary hover:underline"
                onClick={handleGuestLogin}
                disabled={isGuestLoading || isLoading}
              >
                {isGuestLoading ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <ArrowRight className="h-3 w-3 mr-1" />}
                Skip & Continue as Guest
              </Button>
              <Link href="#" className="text-[10px] font-bold text-slate-400 hover:text-primary hover:underline uppercase tracking-widest transition-colors">Forgot Password?</Link>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift active:scale-95 transition-all"
              disabled={isLoading || isGuestLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Log In"
              )}
            </Button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em]">
                <span className="bg-white px-4 text-slate-300">or</span>
              </div>
            </div>

            <Button 
              type="button"
              variant="outline" 
              onClick={handleGoogleLogin}
              className="w-full h-12 bg-white border-slate-200 hover:bg-slate-50 text-slate-900 font-bold text-xs uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all hover-lift active:scale-95"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Continue with Google
            </Button>
          </form>

          <div className="text-center pt-4">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary font-bold hover:underline transition-colors">Join Now</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-4 group cursor-default">
      <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-all shadow-md shadow-primary/5">
        {icon}
      </div>
      <span className="text-slate-700 font-medium text-lg tracking-tight group-hover:text-primary transition-colors">{text}</span>
    </div>
  );
}

export default function RootPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="h-12 w-12 bg-primary rounded-xl animate-pulse flex items-center justify-center text-white font-headline text-xl shadow-lg shadow-primary/20">P</div>
        <p className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Initializing...</p>
      </div>
    }>
      <RootPageContent />
    </Suspense>
  );
}
