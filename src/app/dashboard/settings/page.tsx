
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Bell, Shield, Eye, CreditCard, User } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <section className="space-y-1">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Settings className="text-muted-foreground" /> Settings
        </h1>
        <p className="text-muted-foreground">Manage your account and platform preferences.</p>
      </section>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid grid-cols-4 w-full bg-white/5 h-12 rounded-xl p-1">
          <TabsTrigger value="general" className="rounded-lg data-[state=active]:bg-primary">General</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-primary">Alerts</TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg data-[state=active]:bg-primary">Security</TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg data-[state=active]:bg-primary">Billing</TabsTrigger>
        </TabsList>

        <div className="mt-8">
          <TabsContent value="general">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><User size={20} /> Personal Information</CardTitle>
                <CardDescription>Update your basic account details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input className="bg-white/5 border-white/10" defaultValue="Student Name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input className="bg-white/5 border-white/10" defaultValue="student@example.com" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="space-y-1">
                    <p className="text-sm font-bold">Public Profile</p>
                    <p className="text-xs text-muted-foreground">Allow others to see your achievements.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
              <CardFooter className="border-t border-white/5 p-6">
                <Button className="ml-auto">Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bell size={20} /> Notifications</CardTitle>
                <CardDescription>Control how you receive alerts and updates.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Email Notifications</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>AI Study Reminders</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Achievement Alerts</Label>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Shield size={20} /> Security & Privacy</CardTitle>
                <CardDescription>Protect your account with advanced tools.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Current Password</Label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
                </div>
                <Button variant="outline">Change Password</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CreditCard size={20} /> Subscription & Billing</CardTitle>
                <CardDescription>Manage your premium membership.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 text-center space-y-4">
                  <p className="font-bold">You are currently on the <span className="text-primary">Basic Free Plan</span></p>
                  <Button>Upgrade to Pro</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
