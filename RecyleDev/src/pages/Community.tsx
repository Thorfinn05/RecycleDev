import React, { useState, useEffect } from 'react';
import { MessageSquare, Heart, Share2, Image, Send, Filter, Trash2, User, Calendar, MapPin, Award, Zap, BookOpen, Users, TrendingUp, Globe, RefreshCw, Play, Video } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useUser } from '@/contexts/UserContext';
import { db, collection, addDoc, query, orderBy, limit, getDocs, Timestamp, serverTimestamp, where, doc, updateDoc, increment } from '@/lib/firebase';
import { supabase } from '@/lib/supabase';
import { formatDistanceToNow } from 'date-fns';

const communityEvents = [
  {
    id: 1,
    title: "Beach Cleanup",
    date: "May 15, 2025",
    location: "Malibu Beach",
    participants: 24,
    description: "Join us for a community beach cleanup to collect plastic waste and protect marine life."
  },
  {
    id: 2,
    title: "Recycling Workshop",
    date: "May 22, 2025",
    location: "Community Center",
    participants: 18,
    description: "Learn how to properly sort and recycle different types of plastics."
  },
  {
    id: 3,
    title: "Plastic-Free Living Seminar",
    date: "June 5, 2025",
    location: "Public Library",
    participants: 32,
    description: "Discover tips and strategies for reducing plastic consumption in your daily life."
  }
];

const plasticTypes = {
  'PET': {
    fullName: 'Polyethylene Terephthalate',
    common: 'Water bottles, soda bottles',
    recyclable: true,
    color: 'bg-blue-500'
  },
  'HDPE': {
    fullName: 'High-Density Polyethylene',
    common: 'Milk jugs, shampoo bottles',
    recyclable: true,
    color: 'bg-red-500'
  },
  'PVC': {
    fullName: 'Polyvinyl Chloride',
    common: 'Pipes, vinyl records, credit cards',
    recyclable: false,
    color: 'bg-gray-500'
  },
  'LDPE': {
    fullName: 'Low-Density Polyethylene',
    common: 'Plastic bags, squeeze bottles',
    recyclable: true,
    color: 'bg-green-500'
  },
  'PP': {
    fullName: 'Polypropylene',
    common: 'Yogurt containers, bottle caps',
    recyclable: true,
    color: 'bg-purple-500'
  },
  'PS': {
    fullName: 'Polystyrene',
    common: 'Styrofoam, disposable cutlery',
    recyclable: false,
    color: 'bg-yellow-500'
  },
  'Other': {
    fullName: 'Other Plastics',
    common: 'Various applications',
    recyclable: false,
    color: 'bg-orange-500'
  }
};

const initialPosts = [
  {
    id: '1',
    userId: 'user1',
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://i.pravatar.cc/150?img=1',
      handle: '@eco_sarah'
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    content: 'Just scanned this PET bottle and found out it takes 450 years to decompose! Definitely recycling this one. #RecycleMate #SaveThePlanet',
    image: 'https://images.unsplash.com/photo-1605490573702-43132be9f394?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxhc3RpYyUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D',
    plasticType: 'PET',
    likes: 24,
    comments: 5
  },
  {
    id: '2',
    userId: 'user2',
    user: {
      name: 'Mike Chen',
      avatar: 'https://i.pravatar.cc/150?img=3',
      handle: '@mike_recycles'
    },
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    content: "Made these planters from old HDPE containers! Who says plastic waste can't be beautiful? #Upcycling #PlasticFree",
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRlcnN8ZW58MHx8MHx8fDA%3D',
    plasticType: 'HDPE',
    likes: 57,
    comments: 12
  },
  {
    id: '3',
    userId: 'user3',
    user: {
      name: 'Alex Rivera',
      avatar: 'https://i.pravatar.cc/150?img=8',
      handle: '@alex_eco'
    },
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    content: 'Beach cleanup day! Collected over 30 pounds of plastic waste. Most common items were bottle caps (PP) and food containers (PS). We need to do better! #CleanBeaches',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVhY2glMjBjbGVhbnVwfGVufDB8fDB8fHww',
    plasticType: 'Mixed',
    likes: 134,
    comments: 28
  },
  {
    id: '4',
    userId: 'user4',
    user: {
      name: 'Emma Wilson',
      avatar: 'https://i.pravatar.cc/150?img=5',
      handle: '@emma_eco'
    },
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    content: 'Did you know that only 9% of all plastic ever produced has been recycled? 😱 The rest ends up in landfills or the ocean. Time to make better choices! #PlasticFacts #Sustainability',
    image: null,
    plasticType: null,
    likes: 89,
    comments: 15
  },
  {
    id: '5',
    userId: 'user5',
    user: {
      name: 'David Kim',
      avatar: 'https://i.pravatar.cc/150?img=12',
      handle: '@david_green'
    },
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    content: 'Check out this cool recycled art project made entirely from plastic bottle caps! Collecting different colors for months paid off. #RecycledArt #CreativeSustainability',
    image: 'https://images.unsplash.com/photo-1567016526105-22da7c13for0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVjeWNsZWQlMjBhcnR8ZW58MHx8MHx8fDA%3D',
    plasticType: 'Mixed',
    likes: 201,
    comments: 42
  }
];

interface Post {
  id: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
    handle: string;
  };
  timestamp: Date;
  content: string;
  image: string | null;
  plasticType: string | null;
  likes: number;
  comments: number;
}

const Community = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('feed');
  const [isJoiningEvent, setIsJoiningEvent] = useState(false);
  const [joinedEvents, setJoinedEvents] = useState<number[]>([]);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { toast } = useToast();
  const { user, userData, refreshUserData } = useUser();
  
  useEffect(() => {
    const loadPosts = () => {
      try {
        const savedPosts = localStorage.getItem('community_posts');
        if (savedPosts) {
          const parsedPosts = JSON.parse(savedPosts);
          const postsWithDates = parsedPosts.map((post: any) => ({
            ...post,
            timestamp: new Date(post.timestamp)
          }));
          setPosts(postsWithDates);
        } else {
          setPosts(initialPosts);
          localStorage.setItem('community_posts', JSON.stringify(
            initialPosts.map(post => ({
              ...post,
              timestamp: post.timestamp.toISOString()
            }))
          ));
        }
        
        const savedEvents = localStorage.getItem('joined_events');
        if (savedEvents) {
          setJoinedEvents(JSON.parse(savedEvents));
        }
      } catch (error) {
        console.error("Error loading posts:", error);
        setPosts(initialPosts);
      }
    };

    loadPosts();
  }, []);

  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('community_posts', JSON.stringify(
        posts.map(post => ({
          ...post,
          timestamp: post.timestamp.toISOString()
        }))
      ));
    }
  }, [posts]);

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to post to the community",
        variant: "destructive",
      });
      return;
    }
    
    if (!newPostText.trim()) {
      toast({
        title: "Post content required",
        description: "Please add some text to your post",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const newPost: Post = {
        id: Date.now().toString(),
        userId: user.uid,
        user: {
          name: user.displayName || 'Anonymous User',
          avatar: user.photoURL || 'https://i.pravatar.cc/150?img=5',
          handle: `@${(user.displayName || 'user').toLowerCase().replace(/\s+/g, '_')}`
        },
        content: newPostText,
        image: newPostImage,
        plasticType: extractPlasticType(newPostText),
        likes: 0,
        comments: 0,
        timestamp: new Date(),
      };
      
      setPosts([newPost, ...posts]);
      
      setNewPostText('');
      setNewPostImage(null);
      
      if (userData && !userData.badges[1].earned) {
        toast({
          title: "Badge Earned: Community Contributor!",
          description: "You've made your first post in the community!",
        });
        await refreshUserData();
      }
      
      toast({
        title: "Post created",
        description: "Your post has been shared with the community",
      });
    } catch (error) {
      console.error("Error creating post:", error);
      toast({
        title: "Error",
        description: "Failed to create your post. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const extractPlasticType = (content: string): string | null => {
    const plasticTypeRegex = /#(PET|HDPE|PVC|LDPE|PP|PS)\b/i;
    const match = content.match(plasticTypeRegex);
    return match ? match[1].toUpperCase() : null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setNewPostImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));

    toast({
      title: "Post liked",
      description: "You liked this post",
    });
  };

  const handleRemoveImage = () => {
    setNewPostImage(null);
  };

  const handleJoinEvent = (eventId: number) => {
    setIsJoiningEvent(true);
    
    setTimeout(() => {
      setJoinedEvents([...joinedEvents, eventId]);
      localStorage.setItem('joined_events', JSON.stringify([...joinedEvents, eventId]));
      
      setIsJoiningEvent(false);
      
      toast({
        title: "Event Joined!",
        description: "You have successfully joined this event.",
      });
    }, 1500);
  };

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    
    setTimeout(() => {
      setIsVideoPlaying(false);
    }, 3000);
  };

  const formatPostTime = (date: Date) => {
    return formatDistanceToNow(date, { addSuffix: true });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold mb-6">Community</h1>
        
        <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="feed">Feed</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="learning">Learning</TabsTrigger>
          </TabsList>
          
          <TabsContent value="feed" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardContent className="pt-6">
                    <form onSubmit={handlePostSubmit}>
                      <div className="flex items-start space-x-3 mb-4">
                        <Avatar>
                          <AvatarImage src={user?.photoURL || "https://i.pravatar.cc/150?img=5"} alt="User" />
                          <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Input
                            placeholder="Share your recycling journey..."
                            value={newPostText}
                            onChange={(e) => setNewPostText(e.target.value)}
                            className="min-h-[80px] text-base"
                          />
                        </div>
                      </div>

                      {newPostImage && (
                        <div className="relative mb-4">
                          <img 
                            src={newPostImage} 
                            alt="Post preview" 
                            className="max-h-64 rounded-lg object-cover" 
                          />
                          <Button 
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2"
                            onClick={handleRemoveImage}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <div className="flex space-x-2">
                          <label>
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden" 
                            />
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              className="flex items-center"
                            >
                              <Image className="h-4 w-4 mr-2" /> Add Photo
                            </Button>
                          </label>
                        </div>
                        <Button 
                          type="submit" 
                          className="bg-eco-green hover:bg-eco-green-dark"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <>
                              <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Posting...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" /> Post
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <div className="flex justify-between items-center">
                  <Tabs defaultValue="recent">
                    <TabsList>
                      <TabsTrigger value="recent">Recent</TabsTrigger>
                      <TabsTrigger value="popular">Popular</TabsTrigger>
                      <TabsTrigger value="following">Following</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <Button variant="outline" size="sm" className="flex items-center">
                    <Filter className="h-4 w-4 mr-2" /> Filter
                  </Button>
                </div>

                <div className="space-y-6">
                  {posts.length > 0 ? (
                    posts.map((post) => (
                      <Card key={post.id} className="overflow-hidden">
                        <CardContent className="p-0">
                          <div className="p-4 flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={post.user.avatar} alt={post.user.name} />
                              <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{post.user.name}</div>
                              <div className="text-sm text-gray-500">{post.user.handle} • {formatPostTime(post.timestamp)}</div>
                            </div>
                          </div>
                          
                          <div className="px-4 pb-3">
                            <p className="whitespace-pre-line mb-3">{post.content}</p>
                            {post.plasticType && (
                              <span className={`inline-block ${plasticTypes[post.plasticType as keyof typeof plasticTypes]?.color || 'bg-gray-200'} bg-opacity-20 text-xs px-2 py-1 rounded-full mb-3`}>
                                {post.plasticType}
                              </span>
                            )}
                          </div>
                          
                          {post.image && (
                            <div className="mb-3">
                              <img 
                                src={post.image} 
                                alt="Post content" 
                                className="w-full object-cover max-h-96" 
                              />
                            </div>
                          )}
                        </CardContent>
                        
                        <CardFooter className="p-4 border-t flex justify-between">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-gray-600"
                            onClick={() => handleLike(post.id)}
                          >
                            <Heart className={`h-4 w-4 mr-1 ${post.likes > 0 ? 'fill-red-500 text-red-500' : ''}`} /> 
                            {post.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-gray-600">
                            <MessageSquare className="h-4 w-4 mr-1" /> {post.comments}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-gray-600"
                            onClick={() => {
                              toast({
                                title: "Post shared",
                                description: "Post link copied to clipboard",
                              });
                            }}
                          >
                            <Share2 className="h-4 w-4 mr-1" /> Share
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-gray-500">No posts yet. Be the first to share something!</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-6">
                {user && userData && (
                  <Card>
                    <CardContent className="p-6">
                      <h2 className="text-lg font-medium mb-4">Your Impact</h2>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Items Recycled</span>
                          <span className="font-medium">{userData.totalItemsRecycled}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">CO₂ Saved</span>
                          <span className="font-medium">{userData.co2Saved}kg</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Eco-Points</span>
                          <span className="font-medium">{userData.ecoPoints}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Community Stats</h2>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Members</span>
                        <span className="font-medium">12,547</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Posts Today</span>
                        <span className="font-medium">348</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Items Recycled</span>
                        <span className="font-medium">178,394</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Top Recyclers</h2>
                    <div className="space-y-4">
                      {[
                        { name: 'Emily Chen', avatar: 'https://i.pravatar.cc/150?img=20', items: 243 },
                        { name: 'David Kim', avatar: 'https://i.pravatar.cc/150?img=12', items: 187 },
                        { name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=1', items: 156 },
                      ].map((recycler, index) => (
                        <div key={index} className="flex items-center">
                          <div className="mr-3 font-medium text-gray-500">{index + 1}</div>
                          <Avatar className="h-8 w-8 mr-3">
                            <AvatarImage src={recycler.avatar} alt={recycler.name} />
                            <AvatarFallback>{recycler.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{recycler.name}</div>
                            <div className="text-xs text-gray-500">{recycler.items} items recycled</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Popular Plastic Types</h2>
                    <div className="space-y-3">
                      {Object.entries(plasticTypes).slice(0, 5).map(([key, value]) => (
                        <div key={key} className="flex items-center">
                          <div className={`w-3 h-3 rounded-full ${value.color} mr-3`}></div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{key}</div>
                            <div className="text-xs text-gray-500">{value.common}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="events" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Upcoming Events</h2>
                
                {communityEvents.map(event => (
                  <Card key={event.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-medium mb-2">{event.title}</h3>
                          <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {event.date}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {event.location}
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {joinedEvents.includes(event.id) 
                                ? `${event.participants + 1} participants (You joined)`
                                : `${event.participants} participants`}
                            </div>
                          </div>
                          <p className="text-gray-700 mb-4">{event.description}</p>
                          {joinedEvents.includes(event.id) ? (
                            <Button variant="outline" className="bg-green-50" disabled>
                              ✓ Joined
                            </Button>
                          ) : (
                            <Button 
                              className="bg-eco-green hover:bg-eco-green-dark"
                              onClick={() => handleJoinEvent(event.id)}
                              disabled={isJoiningEvent}
                            >
                              {isJoiningEvent ? (
                                <>
                                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Joining...
                                </>
                              ) : (
                                'Join Event'
                              )}
                            </Button>
                          )}
                        </div>
                        <div className="md:w-48 h-32 bg-eco-green/10 rounded-lg flex items-center justify-center">
                          <Calendar className="h-12 w-12 text-eco-green" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Host an Event</h2>
                    <p className="text-sm text-gray-600 mb-4">
                      Have an idea for a community recycling event? Create your own and invite others to join!
                    </p>
                    <Button 
                      className="w-full bg-eco-green hover:bg-eco-green-dark"
                      onClick={() => {
                        toast({
                          title: "Coming Soon",
                          description: "Event creation will be available in the next update.",
                        });
                      }}
                    >
                      Create Event
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Past Events</h2>
                    <div className="space-y-4">
                      {[
                        { title: "Earth Day Celebration", date: "April 22, 2025", participants: 156 },
                        { title: "Plastic-Free Workshop", date: "April 10, 2025", participants: 42 },
                        { title: "Recycling Drive", date: "March 15, 2025", participants: 88 },
                      ].map((event, index) => (
                        <div key={index} className="pb-3 border-b last:border-b-0">
                          <div className="font-medium">{event.title}</div>
                          <div className="flex justify-between text-sm text-gray-500">
                            <span>{event.date}</span>
                            <span>{event.participants} participants</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Event Calendar</h2>
                    <div className="bg-gray-50 p-4 rounded-lg text-center">
                      <Button variant="outline" className="w-full mb-2">
                        <Calendar className="h-4 w-4 mr-2" /> View Full Calendar
                      </Button>
                      <p className="text-sm text-gray-500">
                        See all upcoming environmental events in your area
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="learning" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Educational Resources</h2>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <div className="bg-eco-green/10 p-4 rounded-full inline-block">
                          <BookOpen className="h-8 w-8 text-eco-green" />
                        </div>
                        <h3 className="text-xl font-medium">Plastic Identification Guide</h3>
                        <p className="text-gray-600">
                          Learn how to identify different types of plastics and understand their recyclability.
                        </p>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            toast({
                              title: "Guide Opened",
                              description: "The guide has been opened in a new tab.",
                            });
                          }}
                        >
                          View Guide
                        </Button>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-eco-blue/10 p-4 rounded-full inline-block">
                          <Globe className="h-8 w-8 text-eco-blue" />
                        </div>
                        <h3 className="text-xl font-medium">Recycling Around the World</h3>
                        <p className="text-gray-600">
                          Discover how different countries approach plastic recycling and waste management.
                        </p>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            toast({
                              title: "Article Opened",
                              description: "The article has been opened in a new tab.",
                            });
                          }}
                        >
                          Read Article
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-medium mb-4">Featured Video: The Life of Plastic</h3>
                    <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                      {isVideoPlaying ? (
                        <div className="w-full h-full bg-black flex items-center justify-center">
                          <div className="text-white">
                            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
                            <p>Loading video...</p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Button 
                            variant="ghost" 
                            size="lg" 
                            className="rounded-full bg-eco-green/20 hover:bg-eco-green/30 p-6"
                            onClick={handlePlayVideo}
                          >
                            <Play className="h-12 w-12 text-eco-green" />
                          </Button>
                          <p className="text-gray-600 mt-4">Click to play demo video</p>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600">
                      This documentary explores the journey of plastic from production to disposal, 
                      highlighting the environmental challenges and innovative solutions.
                    </p>
                    <div className="mt-4 flex space-x-4">
                      <Button variant="outline" size="sm" className="flex items-center">
                        <Video className="h-4 w-4 mr-2" /> More Videos
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center">
                        <Share2 className="h-4 w-4 mr-2" /> Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">Latest Articles</h2>
                <div className="space-y-4">
                  {[
                    { 
                      title: "The Truth About Biodegradable Plastics", 
                      excerpt: "Not all biodegradable plastics break down as expected. Learn the facts about these materials.",
                      author: "Dr. Emma Wilson",
                      date: "April 18, 2025",
                      readTime: "5 min read"
                    },
                    { 
                      title: "10 Creative Ways to Reuse Plastic Containers", 
                      excerpt: "Transform your plastic waste into useful household items with these simple ideas.",
                      author: "Sarah Johnson",
                      date: "April 15, 2025",
                      readTime: "8 min read"
                    },
                    { 
                      title: "Microplastics: The Invisible Threat", 
                      excerpt: "How tiny plastic particles are affecting our oceans, food chain, and health.",
                      author: "Dr. Michael Chen",
                      date: "April 10, 2025",
                      readTime: "12 min read"
                    }
                  ].map((article, index) => (
                    <Card key={index} className="hover:bg-gray-50 transition-colors cursor-pointer">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-medium mb-2">{article.title}</h3>
                        <p className="text-gray-600 mb-4">{article.excerpt}</p>
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>{article.author}</span>
                          <span>{article.date} • {article.readTime}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Quick Facts</h2>
                    <div className="space-y-4">
                      <div className="bg-eco-green/10 p-4 rounded-lg">
                        <div className="flex items-center">
                          <Zap className="h-5 w-5 text-eco-green mr-2" />
                          <span className="font-medium">Plastic Production</span>
                        </div>
                        <p className="text-sm mt-2">
                          Over 380 million tons of plastic are produced worldwide each year.
                        </p>
                      </div>
                      
                      <div className="bg-eco-blue/10 p-4 rounded-lg">
                        <div className="flex items-center">
                          <Zap className="h-5 w-5 text-eco-blue mr-2" />
                          <span className="font-medium">Ocean Pollution</span>
                        </div>
                        <p className="text-sm mt-2">
                          8 million metric tons of plastic enter our oceans every year.
                        </p>
                      </div>
                      
                      <div className="bg-amber-100 p-4 rounded-lg">
                        <div className="flex items-center">
                          <Zap className="h-5 w-5 text-amber-500 mr-2" />
                          <span className="font-medium">Recycling Rate</span>
                        </div>
                        <p className="text-sm mt-2">
                          Only 9% of all plastic waste ever produced has been recycled.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Trending Topics</h2>
                    <div className="space-y-3">
                      {[
                        { topic: "Zero Waste Lifestyle", posts: 324 },
                        { topic: "Plastic Alternatives", posts: 256 },
                        { topic: "Ocean Cleanup", posts: 198 },
                        { topic: "Recycling Tips", posts: 176 },
                        { topic: "Circular Economy", posts: 132 },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center">
                          <div className="mr-3 font-medium text-gray-500">{index + 1}</div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{item.topic}</div>
                            <div className="text-xs text-gray-500">{item.posts} posts</div>
                          </div>
                          <TrendingUp className="h-4 w-4 text-eco-green" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-medium mb-4">Educational Resources</h2>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <BookOpen className="h-4 w-4 mr-2" /> Recycling Guide
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <Video className="h-4 w-4 mr-2" /> Video Tutorials
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <Users className="h-4 w-4 mr-2" /> Community Workshops
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <Globe className="h-4 w-4 mr-2" /> Global Initiatives
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export { plasticTypes };
export default Community;