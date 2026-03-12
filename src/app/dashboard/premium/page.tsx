"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, CheckCircle2, Zap, ShieldCheck, GraduationCap, ArrowRight, Star, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PremiumPage() {
  const { toast } = useToast();
  
  const handleUpgrade = (planName: string) => {
    toast({
      title: "Processing Request",
      description: `Initiating your upgrade to ${planName}. Please wait...`,
    });
  };

  const plans = [
    {
      name: "Student Basic",
      price: "Free",
      description: "Essential tools for individual students to start their journey.",
      features: ["NCERT Library Access", "5 AI Doubts / day", "Basic Mock Tests", "Progress tracking"],
      button: "Current Plan",
      variant: "outline" as const,
      disabled: true,
      color: "border-slate-200"
    },
    {
      name: "Pathshala Pro",
      price: "₹199",
      period: "/mo",
      description: "The complete learning package for serious academic excellence.",
      features: ["Unlimited AI Doubts", "Custom AI Quiz Generation", "Weekly Performance Analysis", "Voice Tutoring Access", "No Ads & Priority AI"],
      button: "Upgrade to Pro",
      variant: "default" as const,
      featured: true,
      color: "border-primary/50 shadow-primary/20 bg-primary/[0.03]"
    },
    {
      name: "Exam Legend",
      price: "₹499",
      period: "/mo",
      description: "Advanced coaching tools designed for competitive aspirants.",
      features: ["Everything in Pro", "Personal AI Mentor", "In-depth Mock Test Analysis", "Verified Certificates", "24/7 Priority Support"],
      button: "Go Legend",
      variant: "secondary" as const,
      legend: true,
      color: "border-accent/50 shadow-accent/20 bg-accent/[0.03]"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-page-in pb-20">
      {/* Hero Header */}
      <section className="text-center space-y-6 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-floating" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-floating" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="relative z-10 space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 py-1.5 px-6 rounded-full hover:bg-primary/20 transition-all shadow-sm font-bold uppercase tracking-widest text-[10px]">
            <Crown className="h-3.5 w-3.5 mr-2 animate-bounce fill-primary/20" /> Premium Membership
          </Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-slate-900 leading-tight">
            Unlock the full power of <span className="text-primary relative inline-block">AI.<div className="absolute bottom-2 left-0 w-full h-3 bg-primary/10 -z-10 rounded-full" /></span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Choose a plan that fits your academic goals and start mastering complex subjects with personalized AI guidance.
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <div className="grid lg:grid-cols-3 gap-8 items-stretch px-4 md:px-0">
        {plans.map((plan) => (
          <Card 
            key={plan.name} 
            className={`flex flex-col relative overflow-hidden transition-all duration-500 hover-lift shadow-2xl rounded-[2.5rem] border-2 group ${
              plan.featured ? "ring-2 ring-primary/20 lg:scale-105 z-20" : 
              plan.legend ? "ring-2 ring-accent/20 lg:scale-105 z-10" : "bg-white/80 border-slate-100"
            } ${plan.color}`}
          >
            {plan.featured && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-6 py-2 rounded-bl-3xl uppercase tracking-widest shadow-lg animate-pulse z-30">
                Recommended
              </div>
            )}

            {plan.legend && (
              <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-[10px] font-bold px-6 py-2 rounded-bl-3xl uppercase tracking-widest shadow-lg z-30">
                Most Popular
              </div>
            )}
            
            <CardHeader className="p-10 pb-6 relative">
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-2xl font-headline font-bold text-slate-800">{plan.name}</CardTitle>
                {plan.featured ? (
                  <Zap className="h-6 w-6 text-primary fill-primary/20 animate-pulse" />
                ) : plan.legend ? (
                  <Sparkles className="h-6 w-6 text-accent fill-accent/20 animate-pulse" />
                ) : (
                  <Star className="h-6 w-6 text-slate-300" />
                )}
              </div>
              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-5xl font-bold text-slate-900 tracking-tighter">{plan.price}</span>
                {plan.period && <span className="text-slate-400 text-base font-semibold">{plan.period}</span>}
              </div>
              <CardDescription className="mt-6 text-sm leading-relaxed text-slate-500 font-medium">
                {plan.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 space-y-5 px-10 pt-4">
              <div className="h-px bg-slate-100 w-full mb-8" />
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-4 group/item">
                  <div className={`mt-1 h-5 w-5 rounded-full flex items-center justify-center shrink-0 group-hover/item:scale-125 transition-transform ${
                    plan.legend ? "bg-accent/10 text-accent" : "bg-emerald-500/10 text-emerald-500"
                  }`}>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-sm font-bold text-slate-600 group-hover/item:text-slate-900 transition-colors">{feature}</span>
                </div>
              ))}
            </CardContent>

            <CardFooter className="p-10">
              <Button 
                className={`w-full h-14 font-bold rounded-2xl transition-all gap-3 tap-scale text-base ${
                  plan.featured ? "bg-primary hover:bg-primary/90 shadow-xl shadow-primary/30" : 
                  plan.legend ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-xl shadow-accent/30" : 
                  "border-slate-200 text-slate-600"
                }`} 
                variant={plan.variant}
                disabled={plan.disabled}
                onClick={() => handleUpgrade(plan.name)}
              >
                {plan.button}
                {!plan.disabled && <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Trust Badges */}
      <section className="grid md:grid-cols-3 gap-12 py-20 px-12 rounded-[4rem] bg-white border border-slate-100 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-transparent pointer-events-none" />
        <FeaturePoint 
          icon={<ShieldCheck className="h-8 w-8" />} 
          title="Safe & Secure" 
          desc="Your study data is fully encrypted. We prioritize your privacy and academic integrity." 
          color="text-emerald-500"
        />
        <FeaturePoint 
          icon={<Zap className="h-8 w-8" />} 
          title="Instant Activation" 
          desc="Unlock your premium tools immediately after purchase. No delays in your learning curve." 
          color="text-amber-500"
        />
        <FeaturePoint 
          icon={<GraduationCap className="h-8 w-8" />} 
          title="Verified Excellence" 
          desc="AI models and learning content are vetted by experts for high academic accuracy." 
          color="text-primary"
        />
      </section>
    </div>
  );
}

function FeaturePoint({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) {
  return (
    <div className="flex flex-col items-center text-center space-y-5 relative z-10 hover-lift transition-all duration-500">
      <div className={`h-20 w-20 rounded-[2rem] bg-white flex items-center justify-center ${color} shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-50 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div className="space-y-2">
        <h4 className="font-headline font-bold text-xl text-slate-800">{title}</h4>
        <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto font-medium">{desc}</p>
      </div>
    </div>
  );
}
