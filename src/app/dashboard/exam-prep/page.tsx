import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, ArrowRight, BookOpen, Clock, Users, Star } from "lucide-react";
import Link from "next/link";

const exams = [
  {
    title: "SSC GD Constables",
    count: "45 Mock Tests",
    students: "12k+ Active",
    image: "https://picsum.photos/seed/ssc/400/250",
    tags: ["Latest", "Recommended"]
  },
  {
    title: "UPSC Prelims 2024",
    count: "120 Subject Tests",
    students: "45k+ Active",
    image: "https://picsum.photos/seed/upsc/400/250",
    tags: ["Premium"]
  },
  {
    title: "IBPS PO / Clerk",
    count: "85 Mock Tests",
    students: "28k+ Active",
    image: "https://picsum.photos/seed/banking/400/250",
    tags: ["Banking"]
  },
  {
    title: "Railway RRB NTPC",
    count: "60 Mock Tests",
    students: "18k+ Active",
    image: "https://picsum.photos/seed/rail/400/250",
    tags: ["New"]
  },
];

export default function ExamPrepPage() {
  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-r from-primary to-blue-600 rounded-[2rem] p-10 md:p-16 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl space-y-6">
          <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-1 px-3">Competitive Exam Center</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight">Cracking exams made simpler with AI.</h1>
          <p className="text-primary-foreground/80 text-lg">
            Personalized study plans, weak area analysis, and thousands of real-time mock tests for SSC, UPSC, Banking, and more.
          </p>
          <div className="flex gap-4 pt-4">
            <Button className="bg-white text-primary hover:bg-white/90 h-12 px-8 font-bold">Browse Courses</Button>
            <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 h-12 px-8">Free Mock Test</Button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-20 hidden lg:block">
          <GraduationCap size={400} />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-headline font-bold">Trending Exams</h2>
          <Button variant="link" className="text-primary">View All <ChevronRight className="h-4 w-4 ml-1" /></Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {exams.map((exam, i) => (
            <Card key={i} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all cursor-pointer">
              <div className="relative aspect-[16/9]">
                <img src={exam.image} alt={exam.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 left-2 flex gap-1">
                  {exam.tags.map(tag => (
                    <Badge key={tag} className="bg-white/90 text-primary hover:bg-white text-[10px] font-bold py-0">{tag}</Badge>
                  ))}
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{exam.title}</h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" /> {exam.count}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" /> {exam.students}
                  </div>
                </div>
                <Button className="w-full mt-2" size="sm" asChild>
                  <Link href="/dashboard/quiz-generator">Start Practice</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <Card className="bg-accent/10 border-accent/20">
          <CardHeader>
            <div className="h-12 w-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
              <Star className="text-accent h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Daily Practice Questions</CardTitle>
            <CardDescription>Keep your streak alive with 10 questions daily.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Take Today's DPQ</Button>
          </CardContent>
        </Card>
        
        <Card className="bg-primary/5 border-primary/10">
          <CardHeader>
            <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <Clock className="text-primary h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Exam Countdown</CardTitle>
            <CardDescription>Stay on track with upcoming examination dates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">SSC CGL 2024</span>
              <span className="text-primary font-bold">14 Days Left</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">IBPS Clerk</span>
              <span className="text-primary font-bold">28 Days Left</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function FileText(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}