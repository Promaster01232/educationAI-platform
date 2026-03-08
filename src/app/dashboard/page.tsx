import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BrainCircuit, GraduationCap, ArrowRight, Star, Clock } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const quickStats = [
    { title: "Books Read", value: "12", icon: BookOpen, color: "text-blue-500" },
    { title: "Tests Taken", value: "24", icon: BrainCircuit, color: "text-purple-500" },
    { title: "Solved Doubts", value: "48", icon: GraduationCap, color: "text-green-500" },
  ];

  const recentActivities = [
    { type: "Quiz", title: "Algebra Chapter 2", time: "2 hours ago" },
    { type: "Doubt", title: "Physics: Newton's 2nd Law", time: "5 hours ago" },
    { type: "Reading", title: "Class 10 History - Rise of Nationalism", time: "Yesterday" },
  ];

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-headline font-bold mb-2">Welcome back, Student! 👋</h1>
        <p className="text-muted-foreground">Ready to master your studies with Pathshala AI?</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        {quickStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 bg-background p-4 rounded-lg border">
              <div className="h-10 w-10 bg-accent/20 rounded-md flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">Chemistry: Organic Compounds</h4>
                <p className="text-sm text-muted-foreground">Chapter 4 • 65% Completed</p>
              </div>
              <Button size="sm" asChild>
                <Link href="/dashboard/library">Resume</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest study sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, i) => (
                <div key={i} className="flex items-center gap-4 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <span className="font-medium">{activity.type}:</span> {activity.title}
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-headline font-bold">Recommended for you</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "SSC GD Mock Test", subtitle: "20 Questions • 30 Mins", link: "/dashboard/exam-prep" },
            { title: "Physics Doubt Solver", subtitle: "Solve equations instantly", link: "/dashboard/doubt-solver" },
            { title: "Smart Revision Notes", subtitle: "Biology Chapter 1-5", link: "/dashboard/smart-notes" },
          ].map((rec, i) => (
            <Card key={i} className="group hover:border-primary transition-colors cursor-pointer overflow-hidden">
              <CardContent className="p-6">
                <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">{rec.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{rec.subtitle}</p>
                <Button variant="ghost" size="sm" className="w-full justify-between" asChild>
                  <Link href={rec.link}>
                    Get Started <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}