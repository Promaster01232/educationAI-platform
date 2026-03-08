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
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Dynamic Background with Geometric Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="w-full max-w-4xl grid lg:grid-cols-[1fr_0.9fr] gap-0 relative z-10 bg-black/40 backdrop-blur-md rounded-[2rem] overflow-hidden border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
        
        {/* Left Side: Feature Showcase */}
        <div className="hidden lg:flex flex-col justify-center p-12 space-y-8 relative overflow-hidden group">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://picsum.photos/seed/pathshala_login_hero/800/800" 
              alt="Hero" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint="student learning futuristic"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c10] via-[#0a0c10]/80 to-transparent" />
          </div>

          <div className="relative z-10 space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <Link href="/" className="flex items-center gap-2.5 w-fit tap-scale">
              <div className="h-9 w-9 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-lg shadow-lg">P</div>
              <span className="font-headline font-bold text-xl text-white">Pathshala AI</span>
            </Link>

            <div className="space-y-3">
              <h1 className="text-4xl font-headline font-bold text-white leading-[1.1] tracking-tighter">
                Unlock Your <br />
                <span className="text-primary">Learning Potential</span>
              </h1>
              <p className="text-muted-foreground text-sm max-w-xs">
                Empowering students with AI-driven tools for academic excellence.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <FeatureItem icon={<GraduationCap className="h-5 w-5" />} text="AI Personalized Tutors" />
              <FeatureItem icon={<Laptop className="h-5 w-5" />} text="Interactive Courses" />
              <FeatureItem icon={<BarChart3 className="h-5 w-5" />} text="Progress Tracking" />
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="bg-white/95 backdrop-blur-2xl flex flex-col justify-center p-8 lg:p-12 space-y-6 animate-in fade-in slide-in-from-right-8 duration-1000">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-headline font-bold text-[#0a0c10]">Welcome Back!</h2>
            <p className="text-xs text-muted-foreground">Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-3">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary focus:border-primary rounded-xl px-4 transition-all text-sm"
                  required
                />
              </div>
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary focus:border-primary rounded-xl px-4 transition-all text-sm"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end">
              <Link href="#" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider">Forgot Password?</Link>
            </div>

            <Button 
              type="submit" 
              className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Log In"
              )}
            </Button>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                <span className="bg-white px-3 text-muted-foreground">or</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-11 bg-white border-gray-200 hover:bg-gray-50 text-[#0a0c10] font-bold text-[10px] uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Continue with Google
            </Button>
          </form>

          <div className="text-center pt-2">
            <p className="text-xs text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary font-bold hover:underline">Join Now</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Link 
        href="/" 
        className="fixed bottom-6 left-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
      >
        <ChevronLeft size={14} />
        Back to Home
      </Link>
    </div>
  );
}

function FeatureItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-3 group cursor-default">
      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-white font-medium text-base tracking-tight">{text}</span>
    </div>
  );
}