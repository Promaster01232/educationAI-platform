"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ArrowRight, Sparkles, ShieldCheck, ChevronLeft } from "lucide-react";

export default function LoginPage() {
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    initiateEmailSignIn(auth, email, password);
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="w-full max-w-md relative z-10 space-y-6">
        <Link 
          href="/" 
          className="inline-flex items-center text-xs text-muted-foreground hover:text-white transition-colors gap-1 group mb-4"
        >
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <Card className="glass-card border-white/5 animate-in fade-in zoom-in-95 duration-700 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="flex justify-center">
              <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white font-headline text-2xl shadow-2xl shadow-primary/40 rotate-3 hover:rotate-0 transition-transform duration-500">P</div>
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-headline font-bold text-white tracking-tight">Welcome Back</CardTitle>
              <CardDescription className="text-muted-foreground/80">Sign in to your Pathshala AI account</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-white/5 border-white/10 text-white focus:ring-primary/50 focus:border-primary/50 transition-all rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">Password</Label>
                  <Link href="#" className="text-[10px] text-primary hover:underline font-bold uppercase tracking-widest">Forgot?</Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-white/5 border-white/10 text-white focus:ring-primary/50 focus:border-primary/50 transition-all rounded-xl"
                  required
                />
              </div>
              <Button type="submit" className="w-full h-12 font-bold shadow-2xl shadow-primary/30 hover-lift text-lg rounded-xl" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <span className="flex items-center gap-2">Sign In <ArrowRight size={18} /></span>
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
                <span className="bg-[#0d1117] px-4 text-muted-foreground/50">New to Pathshala AI?</span>
              </div>
            </div>
            <Button variant="outline" className="w-full h-12 border-white/10 hover:bg-white/5 rounded-xl font-bold" asChild>
              <Link href="/signup">Create Student Account</Link>
            </Button>
          </CardFooter>
        </Card>
        
        <p className="text-center text-[10px] text-muted-foreground/40 uppercase tracking-tighter">
          Secure access powered by Firebase Enterprise Security
        </p>
      </div>
    </div>
  );
}
