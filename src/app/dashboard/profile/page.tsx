
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Mail, 
  Calendar, 
  Settings, 
  Loader2, 
  ChevronRight, 
  Activity, 
  Trophy, 
  CircleUser,
  ListTodo,
  Brain,
  PenTool,
  Clock,
  Star,
  Medal,
  Target,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Zap,
  BarChart3,
  Crown,
  ShieldCheck,
  ArrowUpRight,
  Mic,
  Lock
} from "lucide-react";
import { useUser, useFirestore, updateDocumentNonBlocking, useCollection, useMemoFirebase } from "@/firebase";
import { useEffect, useState, useMemo } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile, updatePassword } from "firebase/auth";
import { doc, collection, query, orderBy, limit } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (user?.displayName) {
      setEditName(user.displayName);
    }
  }, [user]);

  // Fetch AI Activity
  const activityQuery = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return query(
      collection(db, "users", user.uid, "activity"),
      orderBy("timestamp", "desc"),
      limit(20)
    );
  }, [db, user?.uid]);

  const { data: activities, isLoading: isActivityLoading } = useCollection(activityQuery);

  // Fetch Quiz Attempts for the dynamic Achiever system
  const quizAttemptsQuery = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return query(
      collection(db, "users", user.uid, "quizAttempts"),
      orderBy("timestamp", "desc")
    );
  }, [db, user?.uid]);

  const { data: quizAttempts, isLoading: isQuizLoading } = useCollection(quizAttemptsQuery);

  // Calculate Dynamic Stats
  const dynamicStats = useMemo(() => {
    if (!quizAttempts) return { totalPoints: 0, level: 1, levelProgress: 0, accuracy: 0 };
    
    const totalPoints = quizAttempts.reduce((sum, q) => sum + (q.score * 20), 0); // Each correct answer = 20 pts
    const avgAccuracy = quizAttempts.length > 0 
      ? quizAttempts.reduce((sum, q) => sum + q.accuracy, 0) / quizAttempts.length 
      : 0;
    
    const level = Math.floor(totalPoints / 500) + 1;
    const levelProgress = ((totalPoints % 500) / 500) * 100;

    return { totalPoints, level, levelProgress, accuracy: avgAccuracy };
  }, [quizAttempts]);

  if (isUserLoading || !mounted) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="space-y-4 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-xs text-primary font-bold uppercase tracking-widest animate-pulse">Loading Profile...</p>
        </div>
      </div>
    );
  }

  const displayName = user?.displayName || user?.email?.split('@')[0] || "Student";
  const userEmail = user?.email || (user?.isAnonymous ? "Guest Student" : "No email linked");
  const userAvatar = user?.photoURL || "";
  const joinDate = user?.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) 
    : "March 2026";

  const handleSaveProfile = async () => {
    if (!user || !editName.trim() || !db) return;
    setIsSaving(true);
    try {
      await updateProfile(user, { displayName: editName });
      const userRef = doc(db, "users", user.uid);
      updateDocumentNonBlocking(userRef, { 
        name: editName,
        updatedAt: new Date().toISOString()
      });
      setIsEditing(false);
      toast({ title: "Profile Updated", description: "Your display name has been successfully updated." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Update Failed", description: error.message || "Could not update profile." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!user || !newPassword) return;
    if (newPassword !== confirmPassword) {
      toast({ variant: "destructive", title: "Passwords Mismatch", description: "The new passwords do not match." });
      return;
    }
    if (newPassword.length < 6) {
      toast({ variant: "destructive", title: "Too Short", description: "Password must be at least 6 characters." });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      await updatePassword(user, newPassword);
      setIsPasswordOpen(false);
      setNewPassword("");
      setConfirmPassword("");
      toast({ title: "Password Changed", description: "Your account is now more secure." });
    } catch (error: any) {
      if (error.code === 'auth/requires-recent-login') {
        toast({ variant: "destructive", title: "Action Required", description: "For security, please log out and sign in again to change your password." });
      } else {
        toast({ variant: "destructive", title: "Failed", description: error.message });
      }
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-page-in pb-20">
      {/* Main Profile & Achievements Container */}
      <Card className="border-none bg-white shadow-[0_10px_50px_-15px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-0">
          {/* Header Section */}
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left bg-gradient-to-br from-white to-slate-50/30">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 rounded-full scale-125 blur-xl animate-pulse" />
              <Avatar className="h-32 w-32 md:h-40 md:w-40 border-[6px] border-white shadow-2xl bg-white shrink-0">
                <AvatarImage src={userAvatar} />
                <AvatarFallback className="bg-slate-50 text-slate-300">
                  <User size={64} strokeWidth={1.5} />
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="space-y-4 flex-1">
              <div className="space-y-2">
                <div className="flex flex-col md:flex-row items-center gap-3">
                  <h1 className="text-3xl md:text-4xl font-headline font-bold text-slate-900 leading-tight">
                    {displayName}
                  </h1>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-amber-600 hover:opacity-90 text-white border-none px-4 py-1 rounded-full text-[10px] font-bold tracking-tight shadow-lg shadow-amber-500/20 flex items-center gap-1.5">
                    <Crown size={10} className="fill-white" /> Pathshala Pro
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-400 font-medium">
                  <span className="flex items-center gap-2">
                    <Mail size={16} className="text-slate-300" /> 
                    {userEmail}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar size={16} className="text-slate-300" /> 
                    Joined {joinDate}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                <Dialog open={isEditing} onOpenChange={setIsEditing}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="gap-2 text-slate-400 hover:text-primary rounded-xl h-10 px-4 text-xs font-bold transition-all tap-scale">
                      <Settings size={14} /> Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline">Edit Profile</DialogTitle>
                      <DialogDescription>Update your display name below.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name" className="text-xs uppercase font-bold text-slate-400">Full Name</Label>
                        <Input
                          id="name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="rounded-xl border-slate-200 focus:ring-primary h-11"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleSaveProfile} disabled={isSaving || !editName.trim()} className="rounded-xl font-bold h-11 px-8 tap-scale">
                        {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          {/* Achiever Divider */}
          <div className="relative px-8 md:px-12">
            <div className="absolute inset-0 flex items-center px-8 md:px-12">
              <div className="w-full border-t border-slate-100" />
            </div>
            <div className="relative flex justify-center">
              <div className="bg-white px-6 py-2 flex flex-col items-center">
                <div className="h-10 w-10 rounded-lg bg-[#3B82F6] shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center text-white mb-1">
                  <Trophy className="fill-white" size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-800">Achiever</span>
              </div>
            </div>
          </div>

          {/* Achievements Stats Bar - Dynamic */}
          <div className="px-8 md:px-12 pt-4 pb-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-900">Total Quiz Points: <span className="text-primary font-bold">{dynamicStats.totalPoints.toLocaleString()}</span></span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Goal: 5,000</span>
                </div>
                <Progress value={(dynamicStats.totalPoints / 5000) * 100} className="h-2 bg-slate-100" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-900"><span className="text-slate-400">Level {dynamicStats.level}:</span> {dynamicStats.level >= 5 ? 'Master of Gyan' : dynamicStats.level >= 3 ? 'Scholar' : 'Rising Explorer'}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Next Level: {Math.round(dynamicStats.levelProgress)}%</span>
                </div>
                <Progress value={dynamicStats.levelProgress} className="h-2 bg-slate-100" />
              </div>
            </div>
          </div>

          {/* Dynamic Achievement Cards */}
          <div className="px-8 md:px-12 pb-12">
             <div className="flex items-center justify-between mb-6">
               <h3 className="text-lg font-bold flex items-center gap-2">
                 <Zap className="text-amber-400 fill-amber-400/20" /> Your Academic Mastery
               </h3>
               <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 border-emerald-100">Avg Accuracy: {Math.round(dynamicStats.accuracy)}%</Badge>
             </div>
             
             {quizAttempts && quizAttempts.length > 0 ? (
               <div className="grid md:grid-cols-2 gap-4">
                 <AchievementCard 
                    icon={<Brain className="text-primary" size={32} />}
                    title="Quiz Completionist"
                    desc={`You have successfully completed ${quizAttempts.length} AI tests.`}
                    status="Active"
                    reward={`${quizAttempts.length * 20} Bonus Pts`}
                 />
                 <AchievementCard 
                    icon={<Target className="text-rose-500" size={32} />}
                    title="Sharp Shooter"
                    desc="Maintain 80%+ accuracy on topics."
                    progress={{ current: Math.round(dynamicStats.accuracy), total: 100 }}
                    reward="Accuracy Badge"
                 />
                 <AchievementCard 
                    icon={<Sparkles className="text-amber-500" size={32} />}
                    title="Topic Diversity"
                    desc={`You've explored ${new Set(quizAttempts.map(q => q.topic)).size} unique subjects.`}
                    status="Mastering"
                    reward="Knowledge Shield"
                 />
                 <AchievementCard 
                    icon={<BarChart3 className="text-blue-400" size={32} />}
                    title="Level Progress"
                    desc={`Keep solving tests to reach Level ${dynamicStats.level + 1}.`}
                    progress={{ current: Math.round(dynamicStats.levelProgress), total: 100 }}
                    reward="New Profile Frame"
                 />
               </div>
             ) : (
               <div className="bg-slate-50 rounded-[2.5rem] p-12 text-center space-y-4 border-2 border-dashed border-slate-200">
                 <div className="h-16 w-16 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto text-slate-300">
                   <GraduationCap size={32} />
                 </div>
                 <div className="space-y-1">
                   <p className="font-bold text-slate-800">No AI Tests Taken Yet</p>
                   <p className="text-xs text-slate-500 max-w-xs mx-auto">Take your first AI Quiz to start earning achievement points and levels!</p>
                 </div>
                 <Button asChild className="rounded-xl h-11 px-8 font-bold tap-scale shadow-lg shadow-primary/20">
                    <Link href="/dashboard/quiz-generator">Take My First Quiz</Link>
                 </Button>
               </div>
             )}
          </div>
        </CardContent>
      </Card>

      {/* Premium & usage Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2 border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl rounded-[2.5rem] overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-700">
            <Crown size={200} />
          </div>
          <CardHeader className="p-8 md:p-10 pb-0">
            <div className="flex items-center gap-3 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
              <ShieldCheck className="h-4 w-4" /> Pathshala Pro Benefits
            </div>
            <CardTitle className="text-3xl font-headline font-bold">Premium Status: Active</CardTitle>
          </CardHeader>
          <CardContent className="p-8 md:p-10 space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <PremiumBenefit icon={<Zap className="text-amber-400" />} title="Unlimited AI Doubts" desc="Instant solutions for all subjects without any daily limit." />
              <PremiumBenefit icon={<Mic className="text-amber-400" />} title="Voice Tutoring" desc="Full access to real-time interactive vocal explanations." />
              <PremiumBenefit icon={<BarChart3 className="text-amber-400" />} title="Deep Analysis" desc="Detailed weekly performance reports and weak area mapping." />
              <PremiumBenefit icon={<PenTool className="text-amber-400" />} title="Advanced Writing" desc="Unlimited access to high-fidelity creative writing tools." />
            </div>
            
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 w-full sm:w-1/2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span>Premium Mastery</span>
                  <span className="text-amber-400">85% Unlocked</span>
                </div>
                <Progress value={85} className="h-1.5 bg-white/10" />
              </div>
              <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/5 rounded-xl font-bold gap-2 px-6 tap-scale shrink-0">
                <Link href="/dashboard/premium">Manage Pro <ArrowUpRight size={14} /></Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-white shadow-xl rounded-[2.5rem] overflow-hidden flex flex-col">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="divide-y divide-slate-50">
              <Dialog open={isActivityOpen} onOpenChange={setIsActivityOpen}>
                <DialogTrigger asChild>
                  <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50/50 transition-all group tap-scale text-left">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                        <ListTodo className="text-slate-400" />
                      </div>
                      <span className="font-bold text-slate-700 group-hover:text-primary transition-colors">Activity Log</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-300 group-hover:translate-x-1 group-hover:text-primary transition-all" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] h-[600px] flex flex-col p-0 overflow-hidden">
                  <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="font-headline text-2xl flex items-center gap-2">
                      <Activity className="text-primary" /> Your Learning Footprint
                    </DialogTitle>
                    <DialogDescription>Your recent interactions with Pathshala AI tools.</DialogDescription>
                  </DialogHeader>
                  <ScrollArea className="flex-1 p-6 pt-0">
                    {isActivityLoading ? (
                      <div className="flex flex-col items-center justify-center h-full py-12 gap-3">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Scanning logs...</p>
                      </div>
                    ) : activities && activities.length > 0 ? (
                      <div className="space-y-4 pt-4">
                        {activities.map((act) => (
                          <div key={act.id} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50 group hover:bg-white hover:shadow-md transition-all">
                            <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                              {act.type === 'doubt-solver' ? <Brain className="text-orange-400 h-5 w-5" /> : 
                               act.type === 'quiz' ? <Trophy className="text-emerald-500 h-5 w-5" /> :
                               <PenTool className="text-purple-400 h-5 w-5" />}
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-bold text-slate-800">{act.title}</p>
                              <p className="text-xs text-slate-500 line-clamp-1">{act.description}</p>
                              <div className="flex items-center gap-2 pt-1">
                                <Clock className="h-3 w-3 text-slate-300" />
                                <span className="text-[10px] text-slate-400 font-medium">{new Date(act.timestamp).toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full py-12 text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200">
                          <Activity size={32} />
                        </div>
                        <p className="text-xs text-slate-500">No activity logged yet.</p>
                      </div>
                    )}
                  </ScrollArea>
                </DialogContent>
              </Dialog>

              <Dialog open={isPasswordOpen} onOpenChange={setIsPasswordOpen}>
                <DialogTrigger asChild>
                  <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50/50 transition-all group tap-scale text-left">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                        <Lock className="text-slate-400" />
                      </div>
                      <span className="font-bold text-slate-700 group-hover:text-primary transition-colors">Security & Password</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-300 group-hover:translate-x-1 group-hover:text-primary transition-all" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-2xl flex items-center gap-2">
                      <ShieldCheck className="text-emerald-500" /> Account Security
                    </DialogTitle>
                    <DialogDescription>Update your login password below.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">New Password</Label>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        className="rounded-xl h-11 bg-slate-50"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Confirm New Password</Label>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        className="rounded-xl h-11 bg-slate-50"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button 
                      className="w-full h-12 rounded-xl font-bold tap-scale shadow-lg shadow-primary/20" 
                      onClick={handleUpdatePassword}
                      disabled={isUpdatingPassword || !newPassword}
                    >
                      {isUpdatingPassword ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Lock className="h-4 w-4 mr-2" />}
                      Update Security Credentials
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <ProfileListItem icon={<CircleUser className="text-slate-400" />} label="Account Settings" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AchievementCard({ icon, title, desc, status, progress, reward }: any) {
  return (
    <div className="bg-white border border-slate-50 rounded-2xl p-4 flex gap-4 hover:shadow-lg hover:shadow-slate-100/50 transition-all group">
      <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0 shadow-inner">
        {icon}
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between">
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold text-slate-900">{title}</h4>
            <p className="text-[11px] text-slate-400 leading-tight">{desc}</p>
          </div>
          {progress && (
            <span className="text-[10px] font-bold text-slate-400">{progress.current}/{progress.total}</span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {status ? (
              <div className="flex items-center gap-1 text-emerald-500">
                <CheckCircle2 size={12} fill="currentColor" className="text-white" />
                <span className="text-[10px] font-bold">{status}</span>
              </div>
            ) : progress ? (
              <Progress value={(progress.current / progress.total) * 100} className="w-24 h-1.5 bg-slate-50" />
            ) : null}
          </div>
          
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-primary flex items-center gap-1.5 bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
              <Sparkles size={10} className="text-primary fill-primary/20" />
              {reward}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PremiumBenefit({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <div className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center">
          {icon}
        </div>
        <h4 className="text-sm font-bold text-slate-100">{title}</h4>
      </div>
      <p className="text-[11px] text-slate-400 leading-relaxed pl-8">{desc}</p>
    </div>
  );
}

function ProfileListItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50/50 transition-all group tap-scale text-left">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
          {icon}
        </div>
        <span className="font-bold text-slate-700 group-hover:text-primary transition-colors">{label}</span>
      </div>
      <ChevronRight className="h-5 w-5 text-slate-300 group-hover:translate-x-1 group-hover:text-primary transition-all" />
    </button>
  );
}
