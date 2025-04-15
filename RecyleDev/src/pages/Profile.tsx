import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Gift, Settings, LogOut, Award, ThumbsUp, Calendar, Recycle, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/contexts/UserContext';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { format } from 'date-fns';

const Profile = () => {
  const { toast } = useToast();
  const { user, loading, userData } = useUser();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      navigate('/login');
    } catch (error) {
      console.error("Error logging out:", error);
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading your profile...</p>
      </div>
    );
  }

  // Set user's info
  const userInfo = {
    name: user?.displayName || 'Eco User',
    email: user?.email || 'user@example.com',
    avatar: user?.photoURL || 'https://i.pravatar.cc/150?img=9',
    joinDate: user?.metadata?.creationTime ? new Date(user?.metadata?.creationTime).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Recently',
    level: userData?.ecoPoints ? (userData.ecoPoints > 500 ? 'Eco Warrior' : 'Eco Enthusiast') : 'Eco Beginner',
    totalPoints: userData?.ecoPoints || 0,
    nextLevel: userData?.ecoPoints ? (userData.ecoPoints > 500 ? 1500 : 500) : 100,
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    
    // Handle both Firebase Timestamp and regular Date/string formats
    if (typeof timestamp === 'string') {
      return new Date(timestamp).toLocaleDateString();
    }
    
    // Handle Firebase Timestamp with toDate method
    if (timestamp && typeof timestamp.toDate === 'function') {
      return timestamp.toDate().toLocaleDateString();
    }
    
    // Fallback to direct Date object
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile sidebar */}
          <div className="space-y-6">
            {/* Profile card */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src={userInfo.avatar} alt={userInfo.name} />
                      <AvatarFallback>{userInfo.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-white"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  <h2 className="text-2xl font-bold">{userInfo.name}</h2>
                  <p className="text-gray-500 mb-2">{userInfo.email}</p>
                  <div className="bg-eco-green/10 text-eco-green text-sm px-3 py-1 rounded-full">
                    {userInfo.level}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <div className="mb-2 flex justify-between items-center">
                    <div className="text-sm">
                      Level Progress ({userInfo.totalPoints}/{userInfo.nextLevel})
                    </div>
                    <div className="text-sm font-medium">
                      {Math.round((userInfo.totalPoints / userInfo.nextLevel) * 100)}%
                    </div>
                  </div>
                  <Progress value={(userInfo.totalPoints / userInfo.nextLevel) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Stats card */}
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-eco-green/10 p-2 rounded-full mr-4">
                    <Recycle className="h-5 w-5 text-eco-green" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Items Recycled</div>
                    <div className="font-medium">{userData?.totalItemsRecycled || 0}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-eco-blue/10 p-2 rounded-full mr-4">
                    <ThumbsUp className="h-5 w-5 text-eco-blue" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Posts Shared</div>
                    <div className="font-medium">0</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-4">
                    <Award className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Badges Earned</div>
                    <div className="font-medium">
                      {userData?.badges ? userData.badges.filter(badge => badge.earned).length : 0}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-full mr-4">
                    <Calendar className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">CO₂ Saved</div>
                    <div className="font-medium">{userData?.co2Saved || 0}kg</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account actions */}
            <Card>
              <CardContent className="pt-6 space-y-2">
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center">
                    <Settings className="h-4 w-4 mr-2" /> Settings
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-between text-red-500 hover:text-red-500 hover:border-red-200"
                  onClick={handleLogout}
                >
                  <div className="flex items-center">
                    <LogOut className="h-4 w-4 mr-2" /> Log Out
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="history">
              <TabsList className="mb-6">
                <TabsTrigger value="history">Recycling History</TabsTrigger>
                <TabsTrigger value="badges">Badges</TabsTrigger>
                <TabsTrigger value="coupons">Eco-Coupons</TabsTrigger>
              </TabsList>

              <TabsContent value="history" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Recycling History</CardTitle>
                    <CardDescription>
                      Track all the plastic items you've scanned and recycled
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {userData?.recyclingHistory && userData.recyclingHistory.length > 0 ? (
                      <div className="divide-y">
                        {userData.recyclingHistory.map((item) => (
                          <div key={item.id} className="py-4 flex items-center">
                            <div className="h-16 w-16 rounded-md overflow-hidden mr-4">
                              <img 
                                src={item.imageUrl} 
                                alt={`${item.plasticType} item`}
                                className="h-full w-full object-cover" 
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center">
                                <span className="font-medium mr-2">{item.plasticType}</span>
                                {item.recyclable ? (
                                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                    Recyclable
                                  </span>
                                ) : (
                                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded-full">
                                    Not Recyclable
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-gray-500 mt-1">
                                Scanned on {formatDate(item.date)}
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              Details
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>You haven't scanned any items yet.</p>
                        <Button 
                          variant="link" 
                          onClick={() => navigate('/scan')}
                          className="mt-2"
                        >
                          Go scan your first item
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="badges" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Badges</CardTitle>
                    <CardDescription>
                      Achievements earned through your recycling journey
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userData?.badges ? userData.badges.map((badge) => (
                        <Card key={badge.id} className={`border ${!badge.earned ? 'opacity-50' : ''}`}>
                          <CardContent className="p-4 flex items-center">
                            <div className="text-4xl mr-4">{badge.icon}</div>
                            <div>
                              <h3 className="font-medium">{badge.name}</h3>
                              <p className="text-sm text-gray-500">{badge.description}</p>
                              <div className="mt-2">
                                {badge.earned ? (
                                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                    Earned
                                  </span>
                                ) : (
                                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full">
                                    In Progress
                                  </span>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )) : (
                        <p className="col-span-2 text-center py-8 text-muted-foreground">Loading badges...</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="coupons" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Eco-Coupons</CardTitle>
                    <CardDescription>
                      Rewards earned from your recycling efforts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {userData?.availableCoupons && userData.availableCoupons > 0 ? (
                      <div className="space-y-4">
                        {[...Array(userData.availableCoupons)].map((_, index) => {
                          const coupon = {
                            id: `coupon-${index + 1}`,
                            name: `${10 * (index + 1)}% Off Eco Products`,
                            expiry: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'MMMM dd, yyyy'),
                            code: `ECO${10 * (index + 1)}`,
                            used: false
                          };
                          
                          return (
                            <Card key={coupon.id} className={`border-2 ${coupon.used ? 'border-gray-200' : 'border-eco-green'}`}>
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h3 className="font-medium text-lg">{coupon.name}</h3>
                                    <p className="text-sm text-gray-500">
                                      {coupon.used ? 'Used' : `Expires: ${coupon.expiry}`}
                                    </p>
                                  </div>
                                  <div className="flex items-center">
                                    <div className="bg-gray-100 px-3 py-1 rounded text-mono text-sm font-medium mr-2">
                                      {coupon.code}
                                    </div>
                                    <Button 
                                      variant={coupon.used ? "outline" : "default"}
                                      size="sm"
                                      disabled={coupon.used}
                                      className={coupon.used ? "" : "bg-eco-green hover:bg-eco-green-dark"}
                                    >
                                      {coupon.used ? 'Used' : 'Redeem'}
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>You don't have any coupons yet.</p>
                        <p className="text-sm mt-2">Recycle more items to earn rewards!</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;