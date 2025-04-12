
import React from 'react';
import { Camera, Gift, Settings, LogOut, Award, ThumbsUp, Calendar, Recycle, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const Profile = () => {
  const { toast } = useToast();

  // Mock user data
  const user = {
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    avatar: 'https://i.pravatar.cc/150?img=9',
    joinDate: 'January 2023',
    level: 'Eco Warrior',
    totalPoints: 1250,
    nextLevel: 1500,
    stats: {
      itemsRecycled: 78,
      postsShared: 24,
      badgesEarned: 8,
      co2Saved: '35kg'
    }
  };

  // Mock recycling history
  const recyclingHistory = [
    {
      id: '1',
      date: 'April 10, 2023',
      plasticType: 'PET',
      recyclable: true,
      image: 'https://images.unsplash.com/photo-1605490573702-43132be9f394?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxhc3RpYyUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: '2',
      date: 'April 8, 2023',
      plasticType: 'HDPE',
      recyclable: true,
      image: 'https://images.unsplash.com/photo-1591375782154-ffa25ac93392?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: '3',
      date: 'April 5, 2023',
      plasticType: 'PP',
      recyclable: true,
      image: 'https://images.unsplash.com/photo-1592029780222-409ba441aca6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBsYXN0aWMlMjBib3R0bGV8ZW58MHx8MHx8fDA%3D'
    },
  ];

  // Mock badges
  const badges = [
    { id: '1', name: 'Recycling Rookie', description: 'Recycled your first 10 items', icon: '🌱', earned: true },
    { id: '2', name: 'Community Contributor', description: 'Made 5 posts in the community', icon: '👥', earned: true },
    { id: '3', name: 'Plastic Pro', description: 'Correctly identified 20 plastic types', icon: '🔍', earned: true },
    { id: '4', name: 'Earth Defender', description: 'Prevented 10kg of CO2 emissions', icon: '🌍', earned: true },
    { id: '5', name: 'Marketplace Maven', description: 'Made your first marketplace transaction', icon: '🛒', earned: false },
    { id: '6', name: 'Eco Educator', description: 'Completed all learning modules', icon: '📚', earned: false },
  ];

  // Mock coupons
  const coupons = [
    { id: '1', name: '15% Off Eco Products', expiry: 'May 10, 2023', code: 'ECO15', used: false },
    { id: '2', name: 'Free Shipping', expiry: 'April 30, 2023', code: 'FREESHIP', used: false },
    { id: '3', name: '$5 Marketplace Credit', expiry: 'June 15, 2023', code: 'CREDIT5', used: true },
  ];

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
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
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-white"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <p className="text-gray-500 mb-2">{user.email}</p>
                  <div className="bg-eco-green/10 text-eco-green text-sm px-3 py-1 rounded-full">
                    {user.level}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <div className="mb-2 flex justify-between items-center">
                    <div className="text-sm">
                      Level Progress ({user.totalPoints}/{user.nextLevel})
                    </div>
                    <div className="text-sm font-medium">
                      {Math.round((user.totalPoints / user.nextLevel) * 100)}%
                    </div>
                  </div>
                  <Progress value={(user.totalPoints / user.nextLevel) * 100} className="h-2" />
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
                    <div className="font-medium">{user.stats.itemsRecycled}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-eco-blue/10 p-2 rounded-full mr-4">
                    <ThumbsUp className="h-5 w-5 text-eco-blue" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Posts Shared</div>
                    <div className="font-medium">{user.stats.postsShared}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-4">
                    <Award className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Badges Earned</div>
                    <div className="font-medium">{user.stats.badgesEarned}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-full mr-4">
                    <Calendar className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">CO₂ Saved</div>
                    <div className="font-medium">{user.stats.co2Saved}</div>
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
                <Button variant="outline" className="w-full justify-between text-red-500 hover:text-red-500 hover:border-red-200">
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
                    <div className="divide-y">
                      {recyclingHistory.map((item) => (
                        <div key={item.id} className="py-4 flex items-center">
                          <div className="h-16 w-16 rounded-md overflow-hidden mr-4">
                            <img 
                              src={item.image} 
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
                              Scanned on {item.date}
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Details
                          </Button>
                        </div>
                      ))}
                    </div>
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
                      {badges.map((badge) => (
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
                      ))}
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
                    <div className="space-y-4">
                      {coupons.map((coupon) => (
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
                      ))}
                    </div>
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
