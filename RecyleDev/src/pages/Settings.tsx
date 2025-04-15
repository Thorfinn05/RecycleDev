
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/contexts/UserContext';
import { 
  User, Bell, Shield, Lock, Eye, EyeOff, Globe, Smartphone, 
  Moon, Sun, Trash2, LogOut, Save, Camera, ArrowLeft
} from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, userData } = useUser();
  
  const [activeTab, setActiveTab] = useState('account');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Form states
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState('Passionate about recycling and sustainability.');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Settings states
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [appNotifications, setAppNotifications] = useState(true);
  const [weeklyGoalReminders, setWeeklyGoalReminders] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('english');
  const [metricUnits, setMetricUnits] = useState(true);
  
  const handleSaveChanges = () => {
    setIsSaving(true);
    
    // Simulate API call to save changes
    setTimeout(() => {
      setIsSaving(false);
      
      toast({
        title: "Settings Saved",
        description: "Your changes have been saved successfully.",
      });
    }, 1500);
  };
  
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "New password and confirmation password must match.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSaving(true);
    
    // Simulate API call to change password
    setTimeout(() => {
      setIsSaving(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      
      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully.",
      });
    }, 1500);
  };
  
  const handleDeleteAccount = () => {
    toast({
      title: "Are you sure?",
      description: "This action cannot be undone. Your account and all related data will be permanently deleted.",
      variant: "destructive",
      action: (
        <Button 
          variant="destructive" 
          onClick={() => {
            toast({
              title: "Account Scheduled for Deletion",
              description: "Your account will be deleted after a 30-day grace period.",
            });
          }}
        >
          Delete
        </Button>
      ),
    });
  };
  
  const handleSignOut = () => {
    toast({
      title: "Signing out...",
      description: "You will be redirected to the login page.",
    });
    
    // Simulate sign out
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center mb-6">
        <Button 
          variant="ghost" 
          size="sm" 
          className="mr-2"
          onClick={() => navigate('/profile')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Profile
        </Button>
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-3 md:grid-cols-5 lg:w-[600px]">
          <TabsTrigger value="account">
            <User className="h-4 w-4 mr-2" /> Account
          </TabsTrigger>
          <TabsTrigger value="password">
            <Lock className="h-4 w-4 mr-2" /> Password
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <Globe className="h-4 w-4 mr-2" /> Preferences
          </TabsTrigger>
          <TabsTrigger value="privacy">
            <Shield className="h-4 w-4 mr-2" /> Privacy
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your account details and public profile
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user?.photoURL || "https://i.pravatar.cc/150?img=5"} alt="Profile picture" />
                    <AvatarFallback>{displayName?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="absolute bottom-0 right-0 rounded-full h-8 w-8"
                    onClick={() => {
                      toast({
                        title: "Feature Coming Soon",
                        description: "Profile picture upload will be available soon.",
                      });
                    }}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input 
                        id="displayName" 
                        value={displayName} 
                        onChange={(e) => setDisplayName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Input 
                      id="bio" 
                      value={bio} 
                      onChange={(e) => setBio(e.target.value)}
                    />
                    <p className="text-xs text-gray-500">
                      Tell the community a little about yourself and your recycling journey.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => {
                  setDisplayName(user?.displayName || '');
                  setEmail(user?.email || '');
                  setBio('Passionate about recycling and sustainability.');
                }}
              >
                Cancel
              </Button>
              <Button 
                className="bg-eco-green hover:bg-eco-green-dark"
                onClick={handleSaveChanges}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>Saving...</>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" /> Save Changes
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Account Actions</CardTitle>
              <CardDescription>
                Manage your account access and security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4 mr-2" /> Sign Out
                </Button>
                <Button 
                  variant="destructive" 
                  className="w-full justify-start"
                  onClick={handleDeleteAccount}
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="password" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>
                Update your password to maintain account security
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <div className="relative">
                    <Input 
                      id="currentPassword" 
                      type={passwordVisible ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                    <Button 
                      type="button"
                      variant="ghost" 
                      size="icon" 
                      className="absolute right-0 top-0 h-full"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                    >
                      {passwordVisible ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <div className="relative">
                    <Input 
                      id="newPassword" 
                      type={passwordVisible ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <div className="relative">
                    <Input 
                      id="confirmPassword" 
                      type={passwordVisible ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button 
                    type="submit"
                    className="bg-eco-green hover:bg-eco-green-dark"
                    disabled={
                      isSaving || 
                      !currentPassword || 
                      !newPassword || 
                      !confirmPassword
                    }
                  >
                    {isSaving ? "Updating..." : "Update Password"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>
                Add an extra layer of security to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Enable 2FA</h4>
                  <p className="text-sm text-gray-500">
                    Protect your account with two-factor authentication
                  </p>
                </div>
                <Switch 
                  onCheckedChange={() => {
                    toast({
                      title: "Coming Soon",
                      description: "Two-factor authentication will be available in a future update.",
                    });
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Customize how you receive updates and alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Email Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="email-notifications" className="text-base font-normal">
                      All Email Notifications
                    </Label>
                    <p className="text-sm text-gray-500">
                      Receive all notifications via email
                    </p>
                  </div>
                  <Switch 
                    id="email-notifications" 
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                  />
                </div>
                
                <Separator />
                
                <h3 className="text-lg font-medium">App Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="app-notifications" className="text-base font-normal">
                      Push Notifications
                    </Label>
                    <p className="text-sm text-gray-500">
                      Receive notifications in the app
                    </p>
                  </div>
                  <Switch 
                    id="app-notifications" 
                    checked={appNotifications}
                    onCheckedChange={setAppNotifications}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="weekly-reminders" className="text-base font-normal">
                      Weekly Goal Reminders
                    </Label>
                    <p className="text-sm text-gray-500">
                      Get reminders about your weekly recycling goals
                    </p>
                  </div>
                  <Switch 
                    id="weekly-reminders" 
                    checked={weeklyGoalReminders}
                    onCheckedChange={setWeeklyGoalReminders}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="bg-eco-green hover:bg-eco-green-dark"
                onClick={handleSaveChanges}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Notification Settings"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>
                Customize your app experience
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="dark-mode" className="text-base font-normal">
                    Dark Mode
                  </Label>
                  <p className="text-sm text-gray-500">
                    Switch between light and dark themes
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Sun className="h-4 w-4 text-gray-500" />
                  <Switch 
                    id="dark-mode" 
                    checked={darkMode}
                    onCheckedChange={(checked) => {
                      setDarkMode(checked);
                      toast({
                        title: `${checked ? 'Dark' : 'Light'} Mode Activated`,
                        description: "Theme preference saved.",
                      });
                    }}
                  />
                  <Moon className="h-4 w-4 text-gray-500" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Language & Region</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <select 
                    id="language"
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="english">English</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="german">German</option>
                    <option value="chinese">Chinese</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="metric-units" className="text-base font-normal">
                      Use Metric Units
                    </Label>
                    <p className="text-sm text-gray-500">
                      Display measurements in metric (kg, km) instead of imperial
                    </p>
                  </div>
                  <Switch 
                    id="metric-units" 
                    checked={metricUnits}
                    onCheckedChange={setMetricUnits}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="bg-eco-green hover:bg-eco-green-dark"
                onClick={handleSaveChanges}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Preferences"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>
                Control your data and privacy options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Profile Privacy</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="public-profile" className="text-base font-normal">
                      Public Profile
                    </Label>
                    <p className="text-sm text-gray-500">
                      Allow other users to view your profile
                    </p>
                  </div>
                  <Switch 
                    id="public-profile" 
                    defaultChecked
                    onCheckedChange={(checked) => {
                      toast({
                        title: `Profile ${checked ? 'Public' : 'Private'}`,
                        description: `Your profile is now ${checked ? 'visible to' : 'hidden from'} other users.`,
                      });
                    }}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="activity-visible" className="text-base font-normal">
                      Activity Visibility
                    </Label>
                    <p className="text-sm text-gray-500">
                      Show your recycling activity in the community feed
                    </p>
                  </div>
                  <Switch 
                    id="activity-visible" 
                    defaultChecked
                  />
                </div>
                
                <Separator />
                
                <h3 className="text-lg font-medium">Data Usage</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="analytics" className="text-base font-normal">
                      Usage Analytics
                    </Label>
                    <p className="text-sm text-gray-500">
                      Help improve the app by sharing anonymous usage data
                    </p>
                  </div>
                  <Switch 
                    id="analytics" 
                    defaultChecked
                  />
                </div>
                
                <div className="space-y-2 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      toast({
                        title: "Privacy Policy",
                        description: "Privacy policy opened in a new tab.",
                      });
                    }}
                  >
                    View Privacy Policy
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      toast({
                        title: "Data Export Requested",
                        description: "Your data export has been requested. You will receive a download link via email within 48 hours.",
                      });
                    }}
                  >
                    Request Data Export
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="bg-eco-green hover:bg-eco-green-dark"
                onClick={handleSaveChanges}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Privacy Settings"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;