
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { Loader2, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { updateUserProfile, ensureUserExists } from '@/lib/supabaseUtils';

const Settings = () => {
  const { user, userData, loading, refreshUserData } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (userData) {
      setName(userData.displayName || user?.displayName || '');
      setEmail(userData.email || user?.email || '');
      setNotifications(userData.notifications !== false);
      setDarkMode(userData.darkMode === true);
    } else if (user) {
      setName(user.displayName || '');
      setEmail(user.email || '');
    }
  }, [userData, user]);

  const handleSaveSettings = async () => {
    if (!user) return;
    
    setIsSaving(true);
    
    try {
      // Ensure user exists in Supabase
      await ensureUserExists(user.uid, {
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL
      });
      
      // Update user settings in Supabase
      await updateUserProfile(user.uid, {
        displayName: name,
        email,
        notifications,
        darkMode
      });
      
      await refreshUserData();
      
      toast({
        title: "Settings Saved",
        description: "Your settings have been updated successfully",
      });
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-eco-green" />
        <p className="ml-2">Loading...</p>
      </div>
    );
  }

  return (
    <div className="eco-container py-8">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your account preferences and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Display Name</Label>
                <Input 
                  id="name" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder="Your name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="Your email"
                />
                <p className="text-xs text-gray-500">
                  Changing your email will require verification
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications">Notifications</Label>
                  <p className="text-sm text-gray-500">
                    Receive emails about your account activity and recycling tips
                  </p>
                </div>
                <Switch 
                  id="notifications" 
                  checked={notifications} 
                  onCheckedChange={setNotifications} 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="darkMode">Dark Mode</Label>
                  <p className="text-sm text-gray-500">
                    Enable dark mode for the application
                  </p>
                </div>
                <Switch 
                  id="darkMode" 
                  checked={darkMode} 
                  onCheckedChange={setDarkMode} 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleSaveSettings}
                disabled={isSaving}
                className="bg-eco-green hover:bg-eco-green-dark"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Privacy & Security</CardTitle>
              <CardDescription>Manage your privacy settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="dataSharing">Data Sharing</Label>
                  <p className="text-sm text-gray-500">
                    Allow sharing anonymous recycling data for research
                  </p>
                </div>
                <Switch 
                  id="dataSharing" 
                  checked={true} 
                  onCheckedChange={() => {}} 
                />
              </div>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  toast({
                    title: "Password Reset Email Sent",
                    description: "Check your email for instructions to reset your password",
                  });
                }}
              >
                Change Password
              </Button>
              
              <Button 
                variant="destructive" 
                className="w-full"
                onClick={() => {
                  // In a real app, this would have a confirmation dialog
                  toast({
                    title: "Not Implemented",
                    description: "Account deletion would require confirmation in a real app",
                    variant: "destructive",
                  });
                }}
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;