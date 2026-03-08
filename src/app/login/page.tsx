"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Mail, Lock, ChevronLeft, Sparkles, CheckCircle2, GraduationCap, Laptop, BarChart3 } from "lucide-react";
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
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-body">
      {/* Dynamic Background with Geometric Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 right-[10%] opacity-20 animate-bounce">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 0L37.3205 30H2.67949L20 0Z" fill="white" />
          </svg>
        </div>
        <div className="absolute bottom-40 left-[15%] opacity-20 animate-pulse">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <rect width="30" height="30" fill="white" />
          </svg>
        </div>
      </div>

      <div className="w-full max-w-5xl grid lg:grid-cols-[1.2fr_1fr] gap-0 relative z-10 bg-black/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
        
        {/* Left Side: Feature Showcase */}
        <div className="hidden lg:flex flex-col justify-center p-16 space-y-12 relative overflow-hidden group">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://picsum.photos/seed/pathshala_login_hero/800/800" 
              alt="Hero" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint="student learning futuristic"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c10] via-[#0a0c10]/80 to-transparent" />
          </div>

          <div className="relative z-10 space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <Link href="/" className="flex items-center gap-3 w-fit tap-scale">
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white font-headline text-xl shadow-lg">P</div>
              <span className="font-headline font-bold text-2xl text-white">Pathshala AI</span>
            </Link>

            <div className="space-y-4">
              <h1 className="text-5xl font-headline font-bold text-white leading-[1.1] tracking-tighter">
                Unlock Your <br />
                <span className="text-primary">Learning Potential</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-sm">
                Empowering students with AI-driven tools for academic excellence.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <FeatureItem icon={<GraduationCap />} text="AI Personalized Tutors" />
              <FeatureItem icon={<Laptop />} text="Interactive Courses" />
              <FeatureItem icon={<BarChart3 />} text="Progress Tracking" />
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="bg-white/95 backdrop-blur-2xl flex flex-col justify-center p-10 lg:p-16 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-headline font-bold text-[#0a0c10]">Welcome Back!</h2>
            <p className="text-muted-foreground">Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-4">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary focus:border-primary rounded-xl px-4 transition-all"
                  required
                />
              </div>
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary focus:border-primary rounded-xl px-4 transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end">
              <Link href="#" className="text-xs font-bold text-primary hover:underline uppercase tracking-wider">Forgot Password?</Link>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-sm uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Log In"
              )}
            </Button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                <span className="bg-white px-3 text-muted-foreground">or</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-12 bg-white border-gray-200 hover:bg-gray-50 text-[#0a0c10] font-bold text-xs uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Continue with Google
            </Button>
          </form>

          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary font-bold hover:underline">Join Now</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Link 
        href="/" 
        className="fixed bottom-8 left-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
      >
        <ChevronLeft size={16} />
        Back to Home
      </Link>
    </div>
  );
}

function FeatureItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-4 group cursor-default">
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-white font-medium text-lg tracking-tight">{text}</span>
    </div>
  );
}