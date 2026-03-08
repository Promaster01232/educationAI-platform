"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignUp } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, UserPlus, Sparkles, CheckCircle2, ChevronLeft } from "lucide-react";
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
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px] animate-pulse delay-700" />

      <div className="w-full max-w-4xl grid lg:grid-cols-[1fr_380px] gap-8 items-center relative z-10">
        {/* Left Column: Value Prop */}
        <div className="hidden lg:flex flex-col space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          <Link href="/" className="flex items-center gap-2.5 group tap-scale w-fit">
            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white font-headline text-xl shadow-xl shadow-primary/30 group-hover:rotate-3 transition-transform">P</div>
            <span className="font-headline font-bold text-2xl text-white tracking-tight">Pathshala AI</span>
          </Link>
          
          <div className="space-y-4">
            <h1 className="text-5xl font-headline font-bold text-white leading-[1.1] tracking-tighter">
              The Future of <br />
              <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">Education is Here.</span>
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm border-l border-primary/20 pl-4">
              Unlock AI doubt solving and structured prep for Class 1-12 and Competitive Exams.
            </p>
          </div>

          <div className="grid gap-4">
            <FeatureItem delay="delay-0" title="24/7 AI Guru" desc="Instant solutions for any doubt." />
            <FeatureItem delay="delay-150" title="Smart Revision" desc="Summarize chapters into points." color="bg-accent" />
            <FeatureItem delay="delay-300" title="Performance Hub" desc="AI-driven analytics tracking." color="bg-emerald-500" />
          </div>
        </div>

        {/* Right Column: Signup Form */}
        <div className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-1000">
          <Link 
            href="/login" 
            className="inline-flex lg:hidden items-center text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:text-white transition-colors gap-1 group mb-2"
          >
            <ChevronLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
            Sign In Instead
          </Link>

          <Card className="glass-card border-white/5 shadow-2xl overflow-hidden rounded-2xl">
            <div className="h-1 w-full bg-gradient-to-r from-primary via-blue-400 to-accent" />
            <CardHeader className="space-y-1 pt-6 pb-4 px-6">
              <CardTitle className="text-xl font-headline font-bold text-white">Create Account</CardTitle>
              <CardDescription className="text-xs text-muted-foreground/80">Start your excellence journey today.</CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-4">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Rahul Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-10 bg-white/5 border-white/10 text-white focus:ring-primary/50 text-sm rounded-lg"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="rahul@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 bg-white/5 border-white/10 text-white focus:ring-primary/50 text-sm rounded-lg"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 bg-white/5 border-white/10 text-white focus:ring-primary/50 text-sm rounded-lg"
                    required
                  />
                </div>
                <div className="text-[9px] text-muted-foreground/50 leading-tight pt-1">
                  By joining, you agree to our <Link href="#" className="text-primary hover:underline">Terms</Link> and <Link href="#" className="text-primary hover:underline">Privacy</Link>.
                </div>
                <Button type="submit" className="w-full h-10 font-bold shadow-xl shadow-primary/20 hover-lift text-sm rounded-lg mt-2" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">Join Pathshala <UserPlus size={14} /></span>
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-0 pb-6 px-6">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/5"></span>
                </div>
                <div className="relative flex justify-center text-[9px] uppercase font-bold tracking-widest">
                  <span className="bg-[#0d1117] px-3 text-muted-foreground/40">Already a Student?</span>
                </div>
              </div>
              <Button variant="ghost" className="w-full h-9 text-xs text-white hover:bg-white/5 rounded-lg font-bold" asChild>
                <Link href="/login">Sign In Instead</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ title, desc, color = "bg-primary", delay }: any) {
  return (
    <div className={`flex items-start gap-3 group cursor-default animate-in fade-in slide-in-from-left-4 duration-700 ${delay}`}>
      <div className={`h-8 w-8 rounded-xl ${color}/10 flex items-center justify-center ${color.replace('bg-', 'text-')} shrink-0 mt-0.5 transition-all group-hover:scale-110 group-hover:rotate-3`}>
        <CheckCircle2 size={16} />
      </div>
      <div>
        <p className="text-white font-bold text-sm leading-tight">{title}</p>
        <p className="text-[11px] text-muted-foreground/70 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
