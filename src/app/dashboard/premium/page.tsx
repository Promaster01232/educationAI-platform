"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, CheckCircle2, Zap, ShieldCheck, GraduationCap, ArrowRight } from "lucide-react";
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
      disabled: true
    },
    {
      name: "Pathshala Pro",
      price: "₹199",
      period: "/mo",
      description: "The complete learning package for serious academic excellence.",
      features: ["Unlimited AI Doubts", "Custom AI Quiz Generation", "Weekly Performance Analysis", "Voice Tutoring Access", "No Ads & Priority AI"],
      button: "Upgrade to Pro",
      variant: "default" as const,
      featured: true
    },
    {
      name: "Exam Legend",
      price: "₹499",
      period: "/mo",
      description: "Advanced coaching tools designed for competitive aspirants.",
      features: ["Everything in Pro", "Personal AI Mentor", "In-depth Mock Test Analysis", "Verified Certificates", "24/7 Priority Support"],
      button: "Go Legend",
      variant: "secondary" as const
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-page-in pb-20">
      <section className="text-center space-y-4 py-8">
        <Badge className="bg-primary/10 text-primary border-primary/20 py-1 px-4 hover:bg-primary/20 transition-colors shadow-sm">
          <Crown className="h-3 w-3 mr-2 animate-bounce" /> Premium Membership
        </Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
          Unlock the full power of <span className="text-primary">AI.</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Choose a plan that fits your academic goals and start mastering complex subjects with personalized AI guidance.
        </p>
      </section>

      <div className="grid lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <Card 
            key={plan.name} 
            className={`flex flex-col relative overflow-hidden transition-all duration-500 hover-lift shadow-2xl ${
              plan.featured 
                ? "border-primary/50 shadow-primary/20 bg-primary/[0.03] ring-1 ring-primary/20 lg:scale-105 z-10" 
                : "glass-card border-white/5 bg-white/80"
            }`}
          >
            {plan.featured && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest shadow-lg animate-pulse">
                Recommended
              </div>
            )}
            
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center justify-between mb-2">
                <CardTitle className="text-xl font-headline">{plan.name}</CardTitle>
                {plan.featured && <Zap className="h-5 w-5 text-primary fill-primary/20 animate-pulse" />}
              </div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground text-sm font-medium">{plan.period}</span>}
              </div>
              <CardDescription className="mt-4 text-sm leading-relaxed">
                {plan.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 space-y-4 px-8 pt-4">
              <div className="h-px bg-border/50 w-full mb-6" />
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 group">
                  <div className="mt-1 h-4 w-4 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  </div>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">{feature}</span>
                </div>
              ))}
            </CardContent>

            <CardFooter className="p-8">
              <Button 
                className={`w-full h-12 font-bold rounded-xl transition-all gap-2 tap-scale ${
                  plan.featured ? "shadow-lg shadow-primary/25" : "shadow-md"
                }`} 
                variant={plan.variant}
                disabled={plan.disabled}
                onClick={() => handleUpgrade(plan.name)}
              >
                {plan.button}
                {!plan.disabled && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <section className="grid md:grid-cols-3 gap-8 py-16 px-8 rounded-[3rem] bg-white border border-slate-100 shadow-xl">
        <FeaturePoint 
          icon={<ShieldCheck className="h-6 w-6" />} 
          title="Safe & Secure" 
          desc="Your study data is fully encrypted. We prioritize your privacy and academic integrity." 
        />
        <FeaturePoint 
          icon={<Zap className="h-6 w-6" />} 
          title="Instant Activation" 
          desc="Unlock your premium tools immediately after purchase. No delays in your learning curve." 
        />
        <FeaturePoint 
          icon={<GraduationCap className="h-6 w-6" />} 
          title="Verified Excellence" 
          desc="AI models and learning content are vetted by experts for high academic accuracy." 
        />
      </section>
    </div>
  );
}

function FeaturePoint({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-center text-center space-y-4 p-4 hover-lift transition-transform">
      <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner border border-primary/5 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-base text-slate-800">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed px-4">{desc}</p>
      </div>
    </div>
  );
}