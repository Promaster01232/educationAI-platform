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

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    initiateEmailSignUp(auth, email, password);
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column: Value Prop */}
        <div className="hidden lg:flex flex-col space-y-10 animate-in fade-in slide-in-from-left-12 duration-1000">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white font-headline text-2xl shadow-2xl shadow-primary/30 group-hover:scale-110 transition-transform">P</div>
            <span className="font-headline font-bold text-4xl text-white tracking-tight">Pathshala AI</span>
          </Link>
          
          <div className="space-y-6">
            <h1 className="text-6xl font-headline font-bold text-white leading-[1.05] tracking-tighter">
              Join the Future of <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">Bharat's Education.</span>
            </h1>
            <p className="text-muted-foreground text-xl leading-relaxed max-w-md border-l-2 border-primary/20 pl-6">
              Unlock personalized learning, AI doubt solving, and structured preparation for classes 1-12 and competitive exams.
            </p>
          </div>

          <div className="grid gap-6">
            <FeatureItem title="24/7 AI Guru" desc="Instant solutions for any academic doubt, anytime." />
            <FeatureItem title="Smart Revision" desc="Summarize complex chapters into points instantly." color="bg-accent" />
            <FeatureItem title="Performance Hub" desc="Track your mastery with AI-driven analytics." color="bg-emerald-500" />
          </div>
        </div>

        {/* Right Column: Signup Form */}
        <div className="space-y-6 animate-in fade-in slide-in-from-right-12 duration-1000">
          <Link 
            href="/login" 
            className="inline-flex lg:hidden items-center text-xs text-muted-foreground hover:text-white transition-colors gap-1 group mb-2"
          >
            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Sign In Instead
          </Link>

          <Card className="glass-card border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-blue-400 to-accent" />
            <CardHeader className="space-y-2 pt-8 pb-6">
              <CardTitle className="text-3xl font-headline font-bold text-white">Create Account</CardTitle>
              <CardDescription className="text-muted-foreground/80">Start your journey toward academic excellence today.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignup} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Rahul Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 bg-white/5 border-white/10 text-white focus:ring-primary/50 transition-all rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="rahul@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-white/5 border-white/10 text-white focus:ring-primary/50 transition-all rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-white/5 border-white/10 text-white focus:ring-primary/50 transition-all rounded-xl"
                    required
                  />
                </div>
                <div className="text-[10px] text-muted-foreground/60 leading-relaxed pt-2">
                  By creating an account, you agree to our <Link href="#" className="text-primary hover:underline font-medium">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline font-medium">Privacy Policy</Link>.
                </div>
                <Button type="submit" className="w-full h-12 font-bold shadow-2xl shadow-primary/30 hover-lift text-lg rounded-xl mt-2" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">Join Pathshala <UserPlus size={18} /></span>
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-6 pt-2 pb-8">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/5"></span>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="bg-[#0d1117] px-4 text-muted-foreground/50">Already a Student?</span>
                </div>
              </div>
              <Button variant="ghost" className="w-full h-12 text-white hover:bg-white/5 rounded-xl font-bold" asChild>
                <Link href="/login">Sign In to Dashboard</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ title, desc, color = "bg-primary" }: any) {
  return (
    <div className="flex items-start gap-4 group cursor-default">
      <div className={`h-10 w-10 rounded-2xl ${color}/20 flex items-center justify-center ${color.replace('bg-', 'text-')} shrink-0 mt-1 transition-all group-hover:scale-110 group-hover:rotate-3`}>
        <CheckCircle2 size={20} />
      </div>
      <div>
        <p className="text-white font-bold text-lg leading-tight">{title}</p>
        <p className="text-sm text-muted-foreground/80 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
