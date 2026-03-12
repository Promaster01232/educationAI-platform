
"use client";

import { Card, CardContent } from "@/components/ui/card";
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
  Atom,
  ScrollText,
  Microscope,
  CheckCircle2
} from "lucide-react";
import { useUser, useFirestore, updateDocumentNonBlocking, useCollection, useMemoFirebase } from "@/firebase";
import { useEffect, useState } from "react";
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
import { updateProfile } from "firebase/auth";
import { doc, collection, query, orderBy, limit } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (user?.displayName) {
      setEditName(user.displayName);
    }
  }, [user]);

  const activityQuery = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return query(
      collection(db, "users", user.uid, "activity"),
      orderBy("timestamp", "desc"),
      limit(20)
    );
  }, [db, user?.uid]);

  const { data: activities, isLoading: isActivityLoading } = useCollection(activityQuery);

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
                  <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 rounded-full text-[10px] font-bold tracking-tight shadow-lg shadow-primary/20">
                    Pro Member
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
                  <Star className="fill-white" size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-800">Achiever</span>
              </div>
            </div>
          </div>

          {/* Achievements Stats Bar */}
          <div className="px-8 md:px-12 pt-4 pb-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-900">Achievement Points: <span className="text-slate-400">1,450 / 2,000</span></span>
                </div>
                <Progress value={72.5} className="h-1.5 bg-slate-100" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-900"><span className="text-slate-400">Level 4:</span> Rising Explorer</span>
                </div>
                <Progress value={60} className="h-1.5 bg-slate-100" />
              </div>
            </div>
          </div>

          {/* Achievement Cards Grid */}
          <div className="px-8 md:px-12 pb-8 grid md:grid-cols-2 gap-4">
            <AchievementCard 
              icon={<Medal className="text-amber-500 fill-amber-500/10" size={32} />}
              title="First Explorer"
              desc="Created your first project."
              status="Completed"
              reward="50 pts"
            />
            <AchievementCard 
              icon={<Atom className="text-purple-500" size={32} />}
              title="Quantum Contributor"
              desc="Joined your first group study."
              progress={{ current: 3, total: 5 }}
              reward="100 pts"
            />
            <AchievementCard 
              icon={<ScrollText className="text-amber-700" size={32} />}
              title="History Buff"
              desc="Completed a History course."
              status="Completed"
              reward="Special Profile Frame"
              isSpecial
            />
            <AchievementCard 
              icon={<Microscope className="text-blue-400" size={32} />}
              title="Biology Pioneer"
              desc="Solved 10 complex biology problems."
              progress={{ current: 8, total: 10 }}
              reward="75 pts"
            />
          </div>

          {/* Footer View All */}
          <div className="px-8 md:px-12 pb-12">
            <Button variant="ghost" className="w-full h-11 border border-slate-100 rounded-xl font-bold text-slate-400 hover:text-slate-900 transition-all tap-scale">
              View All Achievements (35)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Profile Actions List */}
      <Card className="border-none bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden">
        <div className="divide-y divide-slate-50">
          <Dialog open={isActivityOpen} onOpenChange={setIsActivityOpen}>
            <DialogTrigger asChild>
              <button className="w-full flex items-center justify-between p-6 md:px-8 hover:bg-slate-50/50 transition-all group tap-scale text-left">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                    <ListTodo className="text-slate-400" />
                  </div>
                  <span className="font-bold text-slate-700 group-hover:text-primary transition-colors">AI Activity Log</span>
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
                          {act.type === 'doubt-solver' ? <Brain className="text-orange-400 h-5 w-5" /> : <PenTool className="text-purple-400 h-5 w-5" />}
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-slate-800">{act.title}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{act.description}</p>
                          <div className="flex items-center gap-2 pt-1">
                            <Clock className="h-3 w-3 text-slate-300" />
                            <span className="text-[10px] text-slate-400 font-medium">{new Date(act.timestamp).toLocaleString()}</span>
                            {act.subject && (
                              <Badge variant="outline" className="text-[8px] h-3.5 px-1 bg-white border-slate-100">{act.subject}</Badge>
                            )}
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
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900">No activity yet</p>
                      <p className="text-xs text-slate-500 max-w-[200px]">Start using AI tools to see your progress logs here.</p>
                    </div>
                  </div>
                )}
              </ScrollArea>
              <DialogFooter className="p-6 pt-2">
                <Button onClick={() => setIsActivityOpen(false)} className="w-full rounded-xl h-11 font-bold">Close Logs</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <ProfileListItem icon={<Trophy className="text-slate-400" />} label="Achievements" />
          <ProfileListItem icon={<Settings className="text-slate-400" />} label="Settings" />
          <ProfileListItem icon={<CircleUser className="text-slate-400" />} label="Account" />
        </div>
      </Card>
    </div>
  );
}

function AchievementCard({ icon, title, desc, status, progress, reward, isSpecial }: any) {
  return (
    <div className="bg-white border border-slate-50 rounded-2xl p-4 flex gap-4 hover:shadow-lg hover:shadow-slate-100/50 transition-all group">
      <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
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
            {status === 'Completed' ? (
              <div className="flex items-center gap-1 text-emerald-500">
                <CheckCircle2 size={12} fill="currentColor" className="text-white" />
                <span className="text-[10px] font-bold">Completed</span>
              </div>
            ) : progress ? (
              <Progress value={(progress.current / progress.total) * 100} className="w-24 h-1.5 bg-slate-50" />
            ) : null}
          </div>
          
          <div className="flex items-center gap-1">
            {isSpecial && <PenTool size={10} className="text-slate-400" />}
            <span className="text-[10px] font-bold text-slate-900 flex items-center gap-1">
              {!isSpecial && <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" />}
              {reward}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileListItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-6 md:px-8 hover:bg-slate-50/50 transition-all group tap-scale text-left">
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
