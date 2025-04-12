
import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, Image, Send, Filter, Trash2, User } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

// Mock data for community posts
const mockPosts = [
  {
    id: '1',
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://i.pravatar.cc/150?img=1',
      handle: '@eco_sarah'
    },
    timestamp: '2 hours ago',
    content: 'Just scanned this PET bottle and found out it takes 450 years to decompose! Definitely recycling this one. #RecycleMate #SaveThePlanet',
    image: 'https://images.unsplash.com/photo-1605490573702-43132be9f394?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxhc3RpYyUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D',
    plasticType: 'PET',
    likes: 24,
    comments: 5
  },
  {
    id: '2',
    user: {
      name: 'Mike Chen',
      avatar: 'https://i.pravatar.cc/150?img=3',
      handle: '@mike_recycles'
    },
    timestamp: '5 hours ago',
    content: "Made these planters from old HDPE containers! Who says plastic waste can't be beautiful? #Upcycling #PlasticFree",
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRlcnN8ZW58MHx8MHx8fDA%3D',
    plasticType: 'HDPE',
    likes: 57,
    comments: 12
  },
  {
    id: '3',
    user: {
      name: 'Alex Rivera',
      avatar: 'https://i.pravatar.cc/150?img=8',
      handle: '@alex_eco'
    },
    timestamp: '1 day ago',
    content: 'Beach cleanup day! Collected over 30 pounds of plastic waste. Most common items were bottle caps (PP) and food containers (PS). We need to do better! #CleanBeaches',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVhY2glMjBjbGVhbnVwfGVufDB8fDB8fHww',
    plasticType: 'Mixed',
    likes: 134,
    comments: 28
  }
];

const Community = () => {
  const [posts, setPosts] = useState(mockPosts);
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPostText.trim()) {
      toast({
        title: "Post content required",
        description: "Please add some text to your post",
        variant: "destructive",
      });
      return;
    }
    
    // Create a new post (in a real app, this would be sent to Firebase)
    const newPost = {
      id: (posts.length + 1).toString(),
      user: {
        name: 'Current User',
        avatar: 'https://i.pravatar.cc/150?img=5',
        handle: '@user_eco'
      },
      timestamp: 'Just now',
      content: newPostText,
      image: newPostImage,
      plasticType: 'Not specified',
      likes: 0,
      comments: 0
    };
    
    setPosts([newPost, ...posts]);
    setNewPostText('');
    setNewPostImage(null);
    
    toast({
      title: "Post created",
      description: "Your post has been shared with the community",
    });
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
  };

  const handleRemoveImage = () => {
    setNewPostImage(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <h1 className="text-3xl font-bold mb-6">Community</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main feed column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create post card */}
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handlePostSubmit}>
                  <div className="flex items-start space-x-3 mb-4">
                    <Avatar>
                      <AvatarImage src="https://i.pravatar.cc/150?img=5" alt="User" />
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
                    <Button type="submit" className="bg-eco-green hover:bg-eco-green-dark">
                      <Send className="h-4 w-4 mr-2" /> Post
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Post filters */}
            <div className="flex justify-between items-center">
              <Tabs defaultValue="recent">
                <TabsList>
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="popular">Popular</TabsTrigger>
                </TabsList>
              </Tabs>
              <Button variant="outline" size="sm" className="flex items-center">
                <Filter className="h-4 w-4 mr-2" /> Filter
              </Button>
            </div>

            {/* Posts list */}
            <div className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    {/* Post header */}
                    <div className="p-4 flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={post.user.avatar} alt={post.user.name} />
                        <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{post.user.name}</div>
                        <div className="text-sm text-gray-500">{post.user.handle} • {post.timestamp}</div>
                      </div>
                    </div>
                    
                    {/* Post content */}
                    <div className="px-4 pb-3">
                      <p className="whitespace-pre-line mb-3">{post.content}</p>
                      {post.plasticType && (
                        <span className="inline-block bg-eco-green/10 text-eco-green text-xs px-2 py-1 rounded-full mb-3">
                          {post.plasticType}
                        </span>
                      )}
                    </div>
                    
                    {/* Post image */}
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
                  
                  {/* Post actions */}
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
                    <Button variant="ghost" size="sm" className="text-gray-600">
                      <Share2 className="h-4 w-4 mr-1" /> Share
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community stats */}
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
            
            {/* Top recyclers */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-medium mb-4">Top Recyclers</h2>
                <div className="space-y-4">
                  {[
                    { name: 'Emily Chen', avatar: 'https://i.pravatar.cc/150?img=20', items: 243 },
                    { name: 'David Kim', avatar: 'https://i.pravatar.cc/150?img=12', items: 187 },
                    { name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=1', items: 156 },
                  ].map((user, index) => (
                    <div key={index} className="flex items-center">
                      <div className="mr-3 font-medium text-gray-500">{index + 1}</div>
                      <Avatar className="h-8 w-8 mr-3">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.items} items recycled</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Popular plastic types */}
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
      </div>
    </div>
  );
};

// This is needed for the Scan.tsx page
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

export default Community;
