
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useUser, useCollection, useMemoFirebase } from "@/firebase";
import { 
  collection, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy 
} from "firebase/firestore";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MoreHorizontal, 
  Ban, 
  CheckCircle, 
  Trash2, 
  User as UserIcon, 
  Search, 
  ShieldCheck,
  ExternalLink,
  Loader2,
  Lock
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ADMIN_EMAIL = 'enterspaceindia@gmail.com';

export default function AdminPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    if (user && !isAdmin) {
      router.replace("/dashboard");
    }
  }, [user, isAdmin, router]);

  const usersQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "users"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: users, isLoading } = useCollection(usersQuery);

  const filteredUsers = users?.filter(u => 
    u.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleUpdateStatus = async (userId: string, status: 'active' | 'blocked') => {
    if (!db) return;
    
    const targetUser = users?.find(u => u.id === userId);
    if (targetUser?.email === ADMIN_EMAIL) {
      toast({
        variant: "destructive",
        title: "Action Forbidden",
        description: "The primary administrator account cannot be blocked.",
      });
      return;
    }

    try {
      await updateDoc(doc(db, "users", userId), { status, updatedAt: new Date().toISOString() });
      toast({
        title: `Student ${status === 'active' ? 'Unblocked' : 'Blocked'}`,
        description: `Successfully updated user status.`,
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: err.message,
      });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!db) return;

    const targetUser = users?.find(u => u.id === userId);
    if (targetUser?.email === ADMIN_EMAIL) {
      toast({
        variant: "destructive",
        title: "Action Forbidden",
        description: "The primary administrator account cannot be deleted.",
      });
      return;
    }

    if (!confirm("Are you sure you want to permanently delete this user data? This cannot be undone.")) return;

    try {
      await deleteDoc(doc(db, "users", userId));
      toast({
        title: "Student Data Deleted",
        description: "User profile has been removed from Firestore.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: err.message,
      });
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="space-y-8 animate-page-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <ShieldCheck className="text-red-500" /> Admin Control Center
          </h1>
          <p className="text-muted-foreground">Manage all students and platform access.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name or email..." 
            className="pl-10 h-11 rounded-xl bg-white border-slate-200 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-6">
        <AdminStatCard title="Total Students" value={users?.length || 0} icon={<UserIcon />} color="text-primary" />
        <AdminStatCard title="Active Users" value={users?.filter(u => u.status === 'active').length || 0} icon={<CheckCircle />} color="text-emerald-500" />
        <AdminStatCard title="Blocked Users" value={users?.filter(u => u.status === 'blocked').length || 0} icon={<Ban />} color="text-red-500" />
      </div>

      <Card className="border-slate-200 shadow-xl overflow-hidden bg-white/80 backdrop-blur-md">
        <CardHeader className="border-b bg-slate-50/50">
          <CardTitle>User Directory</CardTitle>
          <CardDescription>View and manage every registered student profile.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm font-medium text-slate-400">Loading user data...</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[250px]">Student</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((u) => (
                  <TableRow key={u.id} className="group transition-colors">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 rounded-lg border border-primary/10 overflow-hidden shadow-inner shrink-0">
                          <AvatarImage src={u.profileImageUrl || ""} />
                          <AvatarFallback className="bg-slate-100 text-slate-400">
                            <UserIcon size={16} />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-700">{u.name}</span>
                          {u.email === ADMIN_EMAIL && (
                            <Badge variant="secondary" className="text-[9px] px-1.5 h-4 bg-red-50 text-red-600 border-red-100 uppercase font-bold">Root Admin</Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-500">{u.email}</TableCell>
                    <TableCell>
                      <Badge variant={u.status === 'blocked' ? "destructive" : "outline"} className="text-[10px] uppercase tracking-widest font-bold">
                        {u.status || 'active'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-400 text-xs">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Unknown'}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 tap-scale">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 glass-card">
                          <DropdownMenuLabel className="text-[10px] uppercase font-bold text-slate-400">Control</DropdownMenuLabel>
                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer gap-2">
                                <ExternalLink className="h-4 w-4" /> View Details
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle className="flex items-center gap-2">
                                  <UserIcon size={20} className="text-primary" /> Student Profile
                                </DialogTitle>
                                <DialogDescription>Full record for {u.name}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <p className="text-[10px] uppercase font-bold text-slate-400">UID</p>
                                    <p className="text-xs font-mono bg-slate-50 p-1.5 rounded border">{u.id}</p>
                                  </div>
                                  <div className="space-y-1">
                                    <p className="text-[10px] uppercase font-bold text-slate-400">Status</p>
                                    <Badge variant={u.status === 'blocked' ? "destructive" : "outline"}>{u.status || 'active'}</Badge>
                                  </div>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[10px] uppercase font-bold text-slate-400">Full Name</p>
                                  <p className="font-bold text-slate-800">{u.name}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[10px] uppercase font-bold text-slate-400">Email Address</p>
                                  <p className="text-slate-600">{u.email}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[10px] uppercase font-bold text-slate-400">Role</p>
                                  <p className="text-xs font-bold text-primary">{u.role?.toUpperCase() || 'STUDENT'}</p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          {u.email !== ADMIN_EMAIL ? (
                            <>
                              <DropdownMenuItem 
                                onClick={() => handleUpdateStatus(u.id, u.status === 'blocked' ? 'active' : 'blocked')}
                                className={`cursor-pointer gap-2 ${u.status === 'blocked' ? 'text-emerald-600' : 'text-orange-600'}`}
                              >
                                {u.status === 'blocked' ? <CheckCircle className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
                                {u.status === 'blocked' ? 'Unblock Account' : 'Block Student'}
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleDeleteUser(u.id)}
                                className="cursor-pointer gap-2 text-destructive focus:bg-destructive/5"
                              >
                                <Trash2 className="h-4 w-4" /> Delete User
                              </DropdownMenuItem>
                            </>
                          ) : (
                            <DropdownMenuItem disabled className="gap-2 text-slate-400 cursor-not-allowed">
                              <Lock className="h-4 w-4" /> Protected Account
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AdminStatCard({ title, value, icon, color }: any) {
  return (
    <Card className="hover-lift border-slate-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">{title}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
          <div className={`h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center ${color} shadow-inner border border-slate-100`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
