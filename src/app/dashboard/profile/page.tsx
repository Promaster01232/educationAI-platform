
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, BookOpen, GraduationCap, Trophy, Settings, Mail, MapPin } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <Card className="glass-card border-none bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
        <CardContent className="p-8 pt-12 md:p-12 text-center md:text-left md:flex md:items-center md:gap-12">
          <Avatar className="h-32 w-32 mx-auto md:mx-0 border-4 border-primary/20 shadow-2xl">
            <AvatarImage src="https://picsum.photos/seed/user/128/128" />
            <AvatarFallback>UN</AvatarFallback>
          </Avatar>
          <div className="space-y-4 mt-6 md:mt-0 flex-1">
            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <h1 className="text-3xl font-headline font-bold">Student Name</h1>
                <Badge className="bg-primary/20 text-primary border-none">Pro Member</Badge>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Mail size={14} /> student@example.com</span>
                <span className="flex items-center gap-1"><MapPin size={14} /> New Delhi, India</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <Button size="sm" className="gap-2"><Settings size={14} /> Edit Profile</Button>
              <Button size="sm" variant="outline">Public Profile</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-3 gap-6">
        <StatsCard icon={<BookOpen />} label="Courses Joined" value="12" />
        <StatsCard icon={<GraduationCap />} label="Mastery Score" value="850" />
        <StatsCard icon={<Trophy />} label="Certificates" value="04" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-lg">Learning Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <BookOpen size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Physics: Chapter 04</p>
                <p className="text-[10px] text-muted-foreground">2 hours ago</p>
              </div>
              <Badge variant="outline" className="text-[9px]">Completed</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-lg">Recent Achievements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl bg-accent/5">
              <div className="h-8 w-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                <Trophy size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Math Master 2024</p>
                <p className="text-[10px] text-muted-foreground">Level 05 achieved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({ icon, label, value }: any) {
  return (
    <Card className="glass-card border-none text-center p-6 space-y-2">
      <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center mx-auto text-primary">
        {icon}
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{label}</p>
    </Card>
  );
}
