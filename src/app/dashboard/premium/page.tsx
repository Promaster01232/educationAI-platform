
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, CheckCircle2, Zap, Star, ShieldCheck, GraduationCap } from "lucide-react";

export default function PremiumPage() {
  const plans = [
    {
      name: "Student Basic",
      price: "Free",
      features: ["NCERT Library", "5 AI Doubts / day", "Basic Mock Tests"],
      button: "Current Plan",
      variant: "outline"
    },
    {
      name: "Pathshala Pro",
      price: "₹199/mo",
      features: ["Unlimited AI Doubts", "Custom AI Quiz", "Weekly Performance", "Voice Tutoring"],
      button: "Upgrade to Pro",
      variant: "default",
      featured: true
    },
    {
      name: "Exam Legend",
      price: "₹499/mo",
      features: ["Everything in Pro", "Personal AI Mentor", "Mock Test Analysis", "Certificates"],
      button: "Go Legend",
      variant: "secondary"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="text-center space-y-4 py-12">
        <Badge className="bg-primary/20 text-primary border-none py-1 px-4">Premium Membership</Badge>
        <h1 className="text-5xl font-headline font-bold">Unlock the full power of <span className="text-primary">AI.</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          Choose a plan that fits your academic goals and start mastering subjects faster.
        </p>
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card key={plan.name} className={`glass-card border-none relative overflow-hidden flex flex-col ${plan.featured ? "ring-2 ring-primary bg-primary/5" : ""}`}>
            {plan.featured && (
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                Recommended
              </div>
            )}
            <CardHeader className="text-center p-8">
              <CardTitle className="text-xl">{plan.name}</CardTitle>
              <div className="text-4xl font-bold mt-4">{plan.price}</div>
              <CardDescription className="mt-2">Billed monthly</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4 px-8">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </CardContent>
            <CardFooter className="p-8 pt-0">
              <Button className="w-full h-12 font-bold" variant={plan.variant as any}>
                {plan.button}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <section className="grid md:grid-cols-3 gap-8 py-12 border-t border-white/5">
        <FeaturePoint icon={<ShieldCheck />} title="Safe & Secure" desc="Your data is protected and encrypted." />
        <FeaturePoint icon={<Zap />} title="Instant Access" desc="Unlock features immediately after payment." />
        <FeaturePoint icon={<GraduationCap />} title="Verified Certs" desc="Get certificates recognized by top schools." />
      </section>
    </div>
  );
}

function FeaturePoint({ icon, title, desc }: any) {
  return (
    <div className="flex flex-col items-center text-center space-y-2">
      <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-primary mb-2">
        {icon}
      </div>
      <h4 className="font-bold text-sm">{title}</h4>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}
