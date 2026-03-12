
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignUp, initiateGoogleSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UserPlus, ChevronLeft, GraduationCap, Laptop, BarChart3, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
    if (!email || !password || !confirmPassword) return;

    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords mismatch",
        description: "Your password and confirm password do not match.",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      await initiateEmailSignUp(auth, email, password, name);
      toast({
        title: "Welcome to Pathshala!",
        description: "Your account has been created successfully.",
      });
    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: error.message || "Could not create account. Please try again.",
      });
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await initiateGoogleSignIn(auth);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Sign-Up Failed",
        description: error.message || "Could not sign up with Google.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 relative overflow-hidden font-body">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.08),transparent)]" />
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-floating" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px] animate-floating" style={{ animationDelay: '3s' }} />
      </div>

      <div className="w-full max-w-4xl grid lg:grid-cols-[1fr_0.9fr] gap-0 relative z-10 bg-white/60 backdrop-blur-3xl rounded-[3rem] overflow-hidden border border-white/50 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.1)]">
        {/* Left Side - Hero Content */}
        <div className="hidden lg:flex flex-col justify-center p-12 space-y-8 relative overflow-hidden group bg-primary/5">
          <div className="absolute inset-0 z-0 opacity-10">
            <img 
              src="https://picsum.photos/seed/pathshala_signup_hero/800/800" 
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
                Empowering the next generation with world-class AI tools and personalized educational roadmaps.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <FeatureItem icon={<GraduationCap className="h-5 w-5" />} text="AI Personalized Tutors" />
              <FeatureItem icon={<Laptop className="h-5 w-5" />} text="Interactive AI Courses" />
              <FeatureItem icon={<BarChart3 className="h-5 w-5" />} text="Real-time Progress Tracker" />
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-white flex flex-col justify-center p-8 lg:p-12 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-headline font-bold text-slate-900 tracking-tight">Create Account</h2>
            <p className="text-sm text-slate-500">Join the AI revolution in education</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Rahul Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl px-4 text-sm transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl px-4 text-sm transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password" title="Min. 8 characters" className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl px-4 text-sm transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-11 bg-slate-50 border-slate-200 text-slate-900 focus:ring-primary focus:border-primary rounded-xl px-4 text-sm transition-all"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift active:scale-95 transition-all mt-4"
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
                <span className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em]">
                <span className="bg-white px-4 text-slate-300">or</span>
              </div>
            </div>

            <Button 
              type="button"
              variant="outline" 
              onClick={handleGoogleSignup}
              className="w-full h-12 bg-white border-slate-200 hover:bg-slate-50 text-slate-900 font-bold text-xs uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all hover-lift active:scale-95"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Google Sign Up
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-slate-500">
              Already a student?{" "}
              <Link href="/?intro=false" className="text-primary font-bold hover:underline transition-colors tap-scale">Log In</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Floating Back Button */}
      <Link 
        href="/" 
        className="fixed bottom-6 right-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors group z-50 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-slate-100"
      >
        <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>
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
