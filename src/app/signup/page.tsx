"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, useUser, initiateEmailSignUp } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, UserPlus, Sparkles, CheckCircle2 } from "lucide-react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    initiateEmailSignUp(auth, email, password);
    // Profile updates would typically happen via a cloud function or subsequent setDoc call
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Column: Value Prop */}
        <div className="hidden lg:flex flex-col space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white font-headline text-2xl shadow-xl shadow-primary/30">P</div>
            <span className="font-headline font-bold text-3xl text-white tracking-tight">Pathshala AI</span>
          </Link>
          <div className="space-y-4">
            <h1 className="text-5xl font-headline font-bold text-white leading-[1.1]">Join the Future of <span className="text-primary">Bharat's Education.</span></h1>
            <p className="text-muted-foreground text-xl leading-relaxed max-w-md">
              Unlock personalized learning, AI doubt solving, and structured preparation for classes 1-12 and competitive exams.
            </p>
          </div>
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-1">
                <CheckCircle2 size={14} />
              </div>
              <div>
                <p className="text-white font-bold">24/7 AI Guru</p>
                <p className="text-sm text-muted-foreground">Never wait for a teacher to solve your doubts.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0 mt-1">
                <CheckCircle2 size={14} />
              </div>
              <div>
                <p className="text-white font-bold">Smart Revision Notes</p>
                <p className="text-sm text-muted-foreground">Summarize long chapters in seconds with AI.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Signup Form */}
        <Card className="glass-card border-white/5 animate-in fade-in zoom-in-95 duration-500">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-headline font-bold text-white">Create Account</CardTitle>
            <CardDescription className="text-muted-foreground">Start your 14-day Pro trial today.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Rahul Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/5 border-white/10 text-white focus:ring-primary/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="rahul@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 text-white focus:ring-primary/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/5 border-white/10 text-white focus:ring-primary/50"
                  required
                />
              </div>
              <div className="text-[10px] text-muted-foreground leading-relaxed">
                By creating an account, you agree to our <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
              </div>
              <Button type="submit" className="w-full h-11 font-bold shadow-lg shadow-primary/20 hover-lift" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <UserPlus className="h-4 w-4 mr-2" />}
                Join Now
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-0">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/5"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0d1117] px-2 text-muted-foreground">Already have an account?</span>
              </div>
            </div>
            <Button variant="ghost" className="w-full text-white hover:bg-white/5" asChild>
              <Link href="/login">Sign In Instead</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
