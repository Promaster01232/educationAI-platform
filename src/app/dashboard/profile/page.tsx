
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, BookOpen, GraduationCap, Trophy, Settings, Mail, Calendar, MapPin, Loader2 } from "lucide-react";
import { useUser } from "@/firebase";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (isUserLoading || !mounted) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Get student details captured during signup or Google sign-in
  const displayName = user?.displayName || user?.email?.split('@')[0] || "Student";
  const userEmail = user?.email || (user?.isAnonymous ? "Guest Student" : "No email linked");
  const userAvatar = user?.photoURL || `https://picsum.photos/seed/${user?.uid}/128/128`;
  const joinDate = user?.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) 
    : "Joining now";

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-page-in">
      {/* Profile Hero Card - Dynamically showing details from auth */}
      <Card className="glass-card border-none bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden shadow-2xl">
        <CardContent className="p-8 pt-12 md:p-12 text-center md:text-left md:flex md:items-center md:gap-12">
          <Avatar className="h-32 w-32 mx-auto md:mx-0 border-4 border-white shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer">
            <AvatarImage src={userAvatar} />
            <AvatarFallback>{displayName[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="space-y-4 mt-6 md:mt-0 flex-1">
            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <h1 className="text-3xl font-headline font-bold text-slate-900">
                  {displayName}
                </h1>
                <Badge className="bg-primary text-white border-none shadow-lg px-3 py-1">
                  {user?.isAnonymous ? "Guest Member" : "Pro Member"}
                </Badge>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-4 text-sm text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Mail size={14} className="text-primary" /> 
                  {userEmail}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-accent" /> 
                  Joined {joinDate}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20 transition-all hover-lift active:scale-95">
                <Settings size={14} /> Edit Profile
              </Button>
              <Button size="sm" variant="outline" className="gap-2 border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all hover-lift active:scale-95">
                Public Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard icon={<BookOpen />} label="Courses Joined" value="12" />
        <StatsCard icon={<GraduationCap />} label="Mastery Score" value="850" />
        <StatsCard icon={<Trophy />} label="Certificates" value="04" />
      </div>

      {/* Secondary Content Grid */}
      <div className="grid md:grid-cols-2 gap-8 pb-12">
        <Card className="glass-card border-none hover-lift shadow-xl">
          <CardHeader>
            <CardTitle className="text-lg font-headline font-bold">Learning Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ActivityItem 
              icon={<BookOpen size={16} className="text-primary" />} 
              title="Physics: Chapter 04" 
              time="2 hours ago" 
              status="Completed" 
            />
            <ActivityItem 
              icon={<GraduationCap size={16} className="text-accent" />} 
              title="Advanced Calculus Quiz" 
              time="Yesterday" 
              status="85% Score" 
            />
          </CardContent>
        </Card>

        <Card className="glass-card border-none hover-lift shadow-xl">
          <CardHeader>
            <CardTitle className="text-lg font-headline font-bold">Recent Achievements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AchievementItem 
              icon={<Trophy size={16} className="text-amber-500" />} 
              title="Math Master 2024" 
              desc="Level 05 achieved" 
            />
            <AchievementItem 
              icon={<User size={16} className="text-teal-500" />} 
              title="Consistent Learner" 
              desc="7 day streak completed" 
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({ icon, label, value }: any) {
  return (
    <Card className="glass-card border-none text-center p-8 space-y-3 hover-lift shadow-xl group">
      <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto text-primary shadow-inner group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
        {icon}
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.2em]">{label}</p>
      </div>
    </Card>
  );
}

function ActivityItem({ icon, title, time, status }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-primary/20 transition-all group shadow-sm">
      <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-[10px] text-slate-400 font-medium">{time}</p>
      </div>
      <Badge variant="outline" className="text-[9px] font-bold border-slate-200 bg-white group-hover:bg-primary group-hover:text-white transition-all">
        {status}
      </Badge>
    </div>
  );
}

function AchievementItem({ icon, title, desc }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-accent/20 transition-all group shadow-sm">
      <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-[10px] text-slate-400 font-medium">{desc}</p>
      </div>
    </div>
  );
}
