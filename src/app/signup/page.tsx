
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignUp } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UserPlus, ChevronLeft, GraduationCap, Laptop, BarChart3, Lock } from "lucide-react";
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
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)]" />
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="w-full max-w-4xl grid lg:grid-cols-[340px_1fr] gap-0 relative z-10 bg-black/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
        
        {/* Signup Form Card */}
        <div className="bg-white/95 backdrop-blur-2xl flex flex-col justify-center p-8 lg:p-10 space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="text-center space-y-1">
            <Link href="/" className="flex items-center justify-center gap-2 mb-4 group tap-scale">
              <div className="h-7 w-7 bg-primary rounded-lg flex items-center justify-center text-white font-headline text-base shadow-lg">P</div>
              <span className="font-headline font-bold text-lg text-[#0a0c10]">Pathshala AI</span>
            </Link>
            <h2 className="text-xl font-headline font-bold text-[#0a0c10]">Create Account</h2>
            <p className="text-muted-foreground text-xs">Join the AI revolution in education.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-3">
            <div className="space-y-2.5">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Rahul Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-9 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-xs"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="email" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-9 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-xs"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="password" title="Min. 8 characters" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Password</Label>
                <div className="relative group">
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-9 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-xs"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="confirmPassword" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Confirm Password</Label>
                <div className="relative group">
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-9 bg-transparent border-primary/20 text-[#0a0c10] focus:ring-primary rounded-xl px-4 text-xs"
                    required
                  />
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-10 bg-primary hover:bg-primary/90 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 hover-lift mt-2 active:scale-95 transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <span className="flex items-center gap-2">Join Pathshala <UserPlus size={12} /></span>
              )}
            </Button>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-[9px] uppercase font-bold tracking-widest">
                <span className="bg-white px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-10 bg-white border-gray-200 hover:bg-gray-50 text-[#0a0c10] font-bold text-[9px] uppercase tracking-widest rounded-xl gap-3 shadow-sm transition-all hover-lift active:scale-95"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-4 w-4" alt="Google" />
              Google Sign Up
            </Button>
          </form>

          <div className="text-center pt-1">
            <p className="text-[11px] text-muted-foreground">
              Already a student?{" "}
              <Link href="/" className="text-primary font-bold hover:underline transition-colors">Log In</Link>
            </p>
          </div>
        </div>

        {/* Feature Showcase */}
        <div className="hidden lg:flex flex-col justify-center p-12 space-y-8 relative overflow-hidden group">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://picsum.photos/seed/pathshala_signup_root/800/800" 
              alt="Hero" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint="student learning futuristic"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0a0c10]/80 to-[#0a0c10]" />
          </div>

          <div className="relative z-10 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="space-y-3">
              <h1 className="text-4xl font-headline font-bold text-white leading-[1.1] tracking-tighter">
                Unlock Your <br />
                <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-accent">Learning Potential</span>
              </h1>
              <p className="text-muted-foreground text-sm max-w-xs">
                Empowering the future generation with world-class AI tools and personalized educational roadmaps.
              </p>
            </div>

            <div className="space-y-4">
              <FeatureItem delay="delay-0" icon={<GraduationCap className="h-5 w-5" />} text="AI Personalized Tutors" />
              <FeatureItem delay="delay-150" icon={<Laptop className="h-5 w-5" />} text="Interactive AI Courses" />
              <FeatureItem delay="delay-300" icon={<BarChart3 className="h-5 w-5" />} text="Live Progress Tracking" />
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Link 
        href="/" 
        className="fixed bottom-6 right-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors group"
      >
        <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>
    </div>
  );
}

function FeatureItem({ icon, text, delay }: { icon: React.ReactNode, text: string, delay: string }) {
  return (
    <div className={`flex items-center gap-3 group cursor-default animate-in fade-in slide-in-from-right-4 duration-700 ${delay}`}>
      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg shadow-primary/5">
        {icon}
      </div>
      <span className="text-white font-medium text-base tracking-tight group-hover:text-primary transition-colors">{text}</span>
    </div>
  );
}
