
import React, { useState } from 'react';
import { Filter, Search, ShoppingCart, Tag, MapPin, Camera, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

// Mock data
const plasticListings = [
  {
    id: '1',
    title: 'PET Bottles (Clean)',
    description: 'Collection of clean, sorted PET bottles. Perfect for recycling.',
    type: 'PET',
    weight: '5kg',
    price: '$12',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1605490573702-43132be9f394?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    seller: {
      name: 'Mike Chen',
      rating: 4.8
    }
  },
  {
    id: '2',
    title: 'HDPE Containers',
    description: 'Various HDPE containers, washed and sorted. Good condition.',
    type: 'HDPE',
    weight: '3kg',
    price: '$8',
    location: 'Portland, OR',
    image: 'https://images.unsplash.com/photo-1523293915678-d126868e96ee?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    seller: {
      name: 'Sarah Johnson',
      rating: 4.9
    }
  },
  {
    id: '3',
    title: 'PP Bottle Caps',
    description: 'Large bag of colorful PP bottle caps for crafts or recycling.',
    type: 'PP',
    weight: '1kg',
    price: '$5',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1604187350708-91d5bf338f91?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    seller: {
      name: 'Alex Rivera',
      rating: 4.7
    }
  }
];

const ecoProducts = [
  {
    id: '1',
    title: 'Recycled Plastic Tote Bag',
    description: 'Made from 100% recycled PET bottles. Durable and waterproof.',
    price: '$24.99',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ecoPoints: 50,
    rating: 4.8
  },
  {
    id: '2',
    title: 'Upcycled Planter Set',
    description: 'Set of 3 planters made from recycled HDPE containers.',
    price: '$18.99',
    image: 'https://images.unsplash.com/photo-1463320898484-cdee8141c787?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ecoPoints: 35,
    rating: 4.6
  },
  {
    id: '3',
    title: 'Recycled Plastic Water Bottle',
    description: 'Durable water bottle made from recycled plastic. 750ml capacity.',
    price: '$22.99',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ecoPoints: 45,
    rating: 4.9
  },
  {
    id: '4',
    title: 'Recycled Plastic Furniture',
    description: 'Outdoor stool made from 100% recycled plastic materials.',
    price: '$49.99',
    image: 'https://images.unsplash.com/photo-1588850560911-aaa64129e0fd?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ecoPoints: 100,
    rating: 4.7
  }
];

const Marketplace = () => {
  const [cartItems, setCartItems] = useState(0);
  const { toast } = useToast();

  const handleAddToCart = () => {
    setCartItems(cartItems + 1);
    toast({
      title: "Added to Cart",
      description: "Item added to your shopping cart",
    });
  };

  const handleCreateListing = () => {
    toast({
      title: "Create Listing",
      description: "This would open a form to create a new listing",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Marketplace</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Button variant="ghost" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center bg-eco-green text-white rounded-full">
                    {cartItems}
                  </span>
                )}
              </Button>
            </div>
            <Button className="bg-eco-green hover:bg-eco-green-dark" onClick={handleCreateListing}>
              <PlusCircle className="h-4 w-4 mr-2" /> Create Listing
            </Button>
          </div>
        </div>

        <Tabs defaultValue="eco-store">
          <TabsList className="mb-8">
            <TabsTrigger value="eco-store">Eco Store</TabsTrigger>
            <TabsTrigger value="buy-plastic">Buy Plastic</TabsTrigger>
            <TabsTrigger value="sell-plastic">Sell Plastic</TabsTrigger>
          </TabsList>
          
          {/* Eco Store Tab */}
          <TabsContent value="eco-store">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Filters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium mb-2">Search</h3>
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search products..." className="pl-10" />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-2">Price Range</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Input placeholder="Min" type="number" />
                        <Input placeholder="Max" type="number" />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-2">Categories</h3>
                      <div className="space-y-2">
                        {['Home Goods', 'Accessories', 'Kitchen', 'Outdoor'].map((category) => (
                          <label key={category} className="flex items-center">
                            <input type="checkbox" className="mr-2" />
                            {category}
                          </label>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <Filter className="h-4 w-4 mr-2" /> Apply Filters
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardContent className="pt-6">
                    <div className="bg-eco-green/10 p-4 rounded-lg">
                      <h3 className="font-medium mb-2">Use Your Eco Points</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        You have <span className="font-medium">350</span> eco points to spend!
                      </p>
                      <Button variant="outline" className="w-full border-eco-green text-eco-green hover:bg-eco-green/10">
                        View Eligible Items
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Products grid */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ecoProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <div className="relative h-48">
                        <img 
                          src={product.image} 
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-eco-green">
                            {product.ecoPoints} Points
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium text-base line-clamp-1">{product.title}</h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
                        <div className="flex justify-between items-center mt-3">
                          <span className="font-medium text-eco-green">{product.price}</span>
                          <div className="flex items-center">
                            <span className="text-sm text-amber-500 mr-1">★</span>
                            <span className="text-sm">{product.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0 px-4 pb-4">
                        <Button 
                          className="w-full bg-eco-green hover:bg-eco-green-dark"
                          onClick={handleAddToCart}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Buy Plastic Tab */}
          <TabsContent value="buy-plastic">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Filters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium mb-2">Search</h3>
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search listings..." className="pl-10" />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-2">Plastic Types</h3>
                      <div className="space-y-2">
                        {['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'].map((type) => (
                          <label key={type} className="flex items-center">
                            <input type="checkbox" className="mr-2" />
                            {type}
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-2">Location</h3>
                      <Input placeholder="Enter city or zip" />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <Filter className="h-4 w-4 mr-2" /> Apply Filters
                    </Button>
                  </CardFooter>
                </Card>
              </div>
              
              {/* Listings grid */}
              <div className="lg:col-span-3">
                <div className="space-y-6">
                  {plasticListings.map((listing) => (
                    <Card key={listing.id}>
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="w-full md:w-1/4">
                            <img 
                              src={listing.image} 
                              alt={listing.title}
                              className="w-full h-40 object-cover rounded-lg"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-medium text-lg">{listing.title}</h3>
                                <div className="flex items-center text-sm mt-1">
                                  <Tag className="h-3 w-3 mr-1 text-eco-blue" />
                                  <span className="mr-3 text-eco-blue font-medium">{listing.type}</span>
                                  <MapPin className="h-3 w-3 mr-1 text-gray-500" />
                                  <span className="text-gray-500">{listing.location}</span>
                                </div>
                              </div>
                              <span className="font-medium text-lg text-eco-green">
                                {listing.price}
                              </span>
                            </div>
                            
                            <p className="text-sm text-gray-600 mt-2 mb-3">
                              {listing.description}
                            </p>
                            
                            <div className="flex flex-wrap items-center gap-2 mb-4">
                              <Badge variant="outline">Weight: {listing.weight}</Badge>
                              <Badge variant="outline">Seller Rating: {listing.seller.rating}★</Badge>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="text-sm text-gray-500">
                                Sold by: {listing.seller.name}
                              </div>
                              <Button 
                                className="bg-eco-blue hover:bg-eco-blue-dark"
                                onClick={handleAddToCart}
                              >
                                Contact Seller
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Sell Plastic Tab */}
          <TabsContent value="sell-plastic">
            <Card>
              <CardHeader>
                <CardTitle>Sell Your Plastic</CardTitle>
                <CardDescription>
                  Create a listing for your sorted plastic waste to connect with buyers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="title" className="text-sm font-medium block mb-1">Listing Title</label>
                      <Input id="title" placeholder="E.g., Clean PET Bottles for Recycling" />
                    </div>
                    
                    <div>
                      <label htmlFor="plasticType" className="text-sm font-medium block mb-1">Plastic Type</label>
                      <select 
                        id="plasticType" 
                        className="w-full h-10 px-3 py-2 border border-input rounded-md"
                      >
                        <option value="">Select Type</option>
                        <option value="PET">PET (1)</option>
                        <option value="HDPE">HDPE (2)</option>
                        <option value="PVC">PVC (3)</option>
                        <option value="LDPE">LDPE (4)</option>
                        <option value="PP">PP (5)</option>
                        <option value="PS">PS (6)</option>
                        <option value="Other">Other (7)</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="weight" className="text-sm font-medium block mb-1">Weight (kg)</label>
                        <Input id="weight" type="number" placeholder="E.g., 5" />
                      </div>
                      <div>
                        <label htmlFor="price" className="text-sm font-medium block mb-1">Price ($)</label>
                        <Input id="price" type="number" placeholder="E.g., 10" />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="location" className="text-sm font-medium block mb-1">Location</label>
                      <Input id="location" placeholder="E.g., San Francisco, CA" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="description" className="text-sm font-medium block mb-1">Description</label>
                      <textarea 
                        id="description" 
                        placeholder="Describe your plastic items (condition, cleanliness, etc.)"
                        className="w-full h-32 px-3 py-2 border border-input rounded-md resize-none"
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-1">Upload Images</label>
                      <div className="border-2 border-dashed rounded-lg p-8 text-center">
                        <div className="flex justify-center mb-4">
                          <Camera className="h-8 w-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 mb-4">Drag and drop images here, or click to browse</p>
                        <label className="inline-block">
                          <input type="file" accept="image/*" multiple className="hidden" />
                          <Button variant="outline">
                            Browse Files
                          </Button>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-4">
                <Button variant="outline">Save as Draft</Button>
                <Button className="bg-eco-green hover:bg-eco-green-dark">
                  Create Listing
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Marketplace;
