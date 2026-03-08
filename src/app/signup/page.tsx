"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignUp } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, UserPlus, Sparkles, CheckCircle2, ChevronLeft, GraduationCap, Laptop, BarChart3 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SignupPage() {
  const [name, setName] = useState("");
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

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    
    try {
      await initiateEmailSignUp(auth, email, password);
    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: error.message || "Could not create account. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-body">
      {/* Dynamic Background with Tech Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)]" />
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />
        
        {/* Floating Tech Shapes */}
        <div className="absolute top-40 left-[10%] opacity-20 animate-bounce">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 0L37.3205 30H2.67949L20 0Z" fill="white" />
          </svg>
        </div>
        <div className="absolute bottom-60 right-[15%] opacity-20 animate-pulse">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <rect width="30" height="30" fill="white" />
          </svg>
        </div>
      </div>

      <div className="w-full max-w-5xl grid lg:grid-cols-[380px_1fr] gap-0 relative z-10 bg-black/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
        
        {/* Left Side: Signup Form Card */}
        <div className="bg-white/95 backdrop-blur-2xl flex flex-col justify-center p-10 lg:p-14 space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="text-center space-y-2">
            <Link href="/" className="flex items-center justify-center gap-2.5 mb-6 group tap-scale">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-lg shadow-lg">P</div>
              <span className="font-headline font-bold text-xl text-[#0a0c10]">Pathshala AI</span>
            </Link>
            <h2 className="text-2xl font-headline font-bold text-[#0a0c10]">Create New Account</h2>
            <p className="text-muted-foreground text-sm">Start your journey into AI excellence.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Rahul Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-sm"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-sm"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password" title="Min. 8 characters" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-sm"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift mt-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <span className="flex items-center gap-2">Join Pathshala <UserPlus size={14} /></span>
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
              className="w-full h-11 bg-white border-gray-200 hover:bg-gray-50 text-[#0a0c10] font-bold text-xs uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Google Sign Up
            </Button>
          </form>

          <div className="text-center pt-2">
            <p className="text-sm text-muted-foreground">
              Already a student?{" "}
              <Link href="/login" className="text-primary font-bold hover:underline">Log In</Link>
            </p>
          </div>
        </div>

        {/* Right Side: Feature Showcase */}
        <div className="hidden lg:flex flex-col justify-center p-16 space-y-12 relative overflow-hidden group">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://picsum.photos/seed/pathshala_join_hero/800/800" 
              alt="Hero" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint="student learning futuristic"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0a0c10]/80 to-[#0a0c10]" />
          </div>

          <div className="relative z-10 space-y-10 animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="space-y-4">
              <h1 className="text-5xl font-headline font-bold text-white leading-[1.1] tracking-tighter">
                Unlock Your <br />
                <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-accent">Learning Potential</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-sm">
                Empowering the future generation with world-class AI tools and personalized educational roadmaps.
              </p>
            </div>

            <div className="space-y-6">
              <FeatureItem delay="delay-0" icon={<GraduationCap />} text="AI Personalized Tutors" />
              <FeatureItem delay="delay-150" icon={<Laptop />} text="Interactive AI Courses" />
              <FeatureItem delay="delay-300" icon={<BarChart3 />} text="Live Progress Tracking" />
            </div>

            <div className="flex gap-4 opacity-50">
              <Sparkles size={24} className="text-primary animate-pulse" />
              <Sparkles size={16} className="text-accent animate-pulse delay-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Link 
        href="/" 
        className="fixed bottom-8 right-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors group"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>
    </div>
  );
}

function FeatureItem({ icon, text, delay }: { icon: React.ReactNode, text: string, delay: string }) {
  return (
    <div className={`flex items-center gap-4 group cursor-default animate-in fade-in slide-in-from-right-4 duration-700 ${delay}`}>
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg shadow-primary/5">
        {icon}
      </div>
      <span className="text-white font-medium text-lg tracking-tight group-hover:text-primary transition-colors">{text}</span>
    </div>
  );
}