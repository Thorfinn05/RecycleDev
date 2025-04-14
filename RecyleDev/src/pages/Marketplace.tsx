
import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Heart, Eye, Tag, Star, AlertCircle, Award, SlidersHorizontal, LayoutGrid, List, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useUser } from '@/contexts/UserContext';
import { useCart } from '@/components/cart/CartContext';
import CartDrawer from '@/components/cart/CartDrawer';

// Product categories
const categories = [
  "All Products",
  "Eco-Friendly Containers",
  "Sustainable Fashion",
  "Home & Garden",
  "Personal Care",
  "Food & Beverages",
  "Eco Gifts"
];

// Mock product data
const products = [
  {
    id: 1,
    name: "Bamboo Toothbrush Set",
    description: "Pack of 4 biodegradable bamboo toothbrushes with charcoal-infused bristles.",
    price: 12.99,
    ecoPointsPrice: 150,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=300&auto=format&fit=crop",
    rating: 4.7,
    reviews: 128,
    stock: 35,
    tags: ["Plastic-Free", "Zero Waste", "Bamboo"],
    featured: true
  },
  {
    id: 2,
    name: "Recycled Plastic Backpack",
    description: "Stylish backpack made from recycled PET bottles with multiple compartments.",
    price: 65.00,
    ecoPointsPrice: 780,
    category: "Sustainable Fashion",
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?q=80&w=300&auto=format&fit=crop",
    rating: 4.5,
    reviews: 89,
    stock: 12,
    tags: ["Recycled PET", "Eco-Friendly", "Fashion"],
    featured: true
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    description: "Double-walled insulated bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 25.00,
    ecoPointsPrice: 300,
    category: "Food & Beverages",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=300&auto=format&fit=crop",
    rating: 4.9,
    reviews: 256,
    stock: 42,
    tags: ["Plastic-Free", "Zero Waste", "Reusable"],
    featured: true
  },
  {
    id: 4,
    name: "Biodegradable Phone Case",
    description: "Protective phone case made from biodegradable materials that decompose naturally.",
    price: 18.99,
    ecoPointsPrice: 220,
    category: "Eco-Friendly Containers",
    image: "https://images.unsplash.com/photo-1619932298284-d6b5a6b3ffce?q=80&w=300&auto=format&fit=crop",
    rating: 4.2,
    reviews: 76,
    stock: 28,
    tags: ["Biodegradable", "Eco-Friendly", "Gadgets"],
    featured: false
  },
  {
    id: 5,
    name: "Reusable Produce Bags Set",
    description: "Set of 8 mesh bags for grocery shopping, perfect replacement for single-use plastic bags.",
    price: 14.99,
    ecoPointsPrice: 180,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1597348989645-4a5dce15134e?q=80&w=300&auto=format&fit=crop",
    rating: 4.6,
    reviews: 112,
    stock: 50,
    tags: ["Zero Waste", "Shopping", "Reusable"],
    featured: false
  },
  {
    id: 6,
    name: "Recycled Plastic Planter",
    description: "Stylish planter made from 100% recycled plastic, perfect for indoor plants.",
    price: 22.50,
    ecoPointsPrice: 270,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1619566310394-2ef305ad3d10?q=80&w=300&auto=format&fit=crop",
    rating: 4.4,
    reviews: 64,
    stock: 18,
    tags: ["Recycled Plastic", "Home Decor", "Plants"],
    featured: false
  },
  {
    id: 7,
    name: "Bamboo Cutlery Set",
    description: "Portable bamboo fork, knife, spoon, and chopsticks with carrying case.",
    price: 16.99,
    ecoPointsPrice: 200,
    category: "Food & Beverages",
    image: "https://images.unsplash.com/photo-1587301669187-732ea66e7617?q=80&w=300&auto=format&fit=crop",
    rating: 4.8,
    reviews: 92,
    stock: 30,
    tags: ["Bamboo", "Zero Waste", "Travel"],
    featured: false
  },
  {
    id: 8,
    name: "Upcycled Tote Bag",
    description: "Durable tote bag made from upcycled materials with artistic designs.",
    price: 29.99,
    ecoPointsPrice: 350,
    category: "Sustainable Fashion",
    image: "https://images.unsplash.com/photo-1582464854582-901d8cc10c94?q=80&w=300&auto=format&fit=crop",
    rating: 4.7,
    reviews: 108,
    stock: 25,
    tags: ["Upcycled", "Fashion", "Reusable"],
    featured: false
  },
  {
    id: 9,
    name: "Eco-Friendly Gift Set",
    description: "Complete zero-waste starter kit with bamboo items and reusable containers.",
    price: 49.99,
    ecoPointsPrice: 600,
    category: "Eco Gifts",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=300&auto=format&fit=crop",
    rating: 4.9,
    reviews: 75,
    stock: 10,
    tags: ["Gift", "Zero Waste", "Starter Kit"],
    featured: true
  },
  {
    id: 10,
    name: "Recycled Paper Notebook",
    description: "Beautiful notebook made from 100% recycled paper with eco-friendly ink.",
    price: 8.99,
    ecoPointsPrice: 110,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?q=80&w=300&auto=format&fit=crop",
    rating: 4.5,
    reviews: 152,
    stock: 65,
    tags: ["Recycled Paper", "Stationery", "Office"],
    featured: false
  },
  {
    id: 11,
    name: "Biodegradable Plant Pots",
    description: "Set of 12 biodegradable pots for seedlings that can be planted directly into soil.",
    price: 11.99,
    ecoPointsPrice: 140,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=300&auto=format&fit=crop",
    rating: 4.3,
    reviews: 86,
    stock: 40,
    tags: ["Gardening", "Biodegradable", "Plants"],
    featured: false
  },
  {
    id: 12,
    name: "Solar Power Bank",
    description: "10,000mAh power bank with solar charging capability for eco-friendly device charging.",
    price: 39.99,
    ecoPointsPrice: 480,
    category: "Eco Gifts",
    image: "https://images.unsplash.com/photo-1581417478175-a9ef18f210c2?q=80&w=300&auto=format&fit=crop",
    rating: 4.4,
    reviews: 118,
    stock: 22,
    tags: ["Solar", "Gadgets", "Sustainable Energy"],
    featured: false
  }
];

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();
  const { userData } = useUser();
  const { addToCart, totalItems } = useCart();

  const toggleFavorite = (productId: number) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
      toast({
        title: "Added to Favorites",
        description: "Item has been added to your favorites",
      });
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredProducts = products.filter(product => product.featured);

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Eco Marketplace</h1>
          <Button 
            variant="outline" 
            className="relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-eco-green text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
        
        {/* Cart drawer */}
        <CartDrawer open={isCartOpen} onOpenChange={setIsCartOpen} />
        
        {/* Info banner */}
        <Card className="mb-8 bg-eco-green/10 border-eco-green">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center">
              <Award className="h-8 w-8 text-eco-green mr-4" />
              <div>
                <h3 className="text-lg font-medium">Redeem Your Eco-Points!</h3>
                <p className="text-sm text-gray-600">
                  You have {userData?.ecoPoints || 0} Eco-Points to spend on sustainable products. 
                  Each product can be purchased with points or regular currency.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Featured products section */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map(product => (
              <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300" 
                  />
                  <Badge className="absolute top-2 right-2 bg-eco-green">Featured</Badge>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart className={favorites.includes(product.id) ? "h-5 w-5 fill-red-500 text-red-500" : "h-5 w-5"} />
                    </Button>
                  </div>
                  <div className="flex items-center space-x-1 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                    <span className="text-gray-500">({product.reviews} reviews)</span>
                  </div>
                </CardHeader>
                <CardContent className="py-0">
                  <CardDescription className="text-sm line-clamp-2 mb-3">{product.description}</CardDescription>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold">${product.price}</span>
                    <Separator orientation="vertical" className="h-4" />
                    <span className="text-sm text-eco-green font-medium">{product.ecoPointsPrice} Points</span>
                  </div>
                </CardContent>
                <CardFooter className="pt-2 flex gap-2">
                  <Button 
                    className="w-full bg-eco-green hover:bg-eco-green-dark"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Main product listing */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar filters */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Filter className="h-5 w-5 mr-2" /> Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Search Products</label>
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input 
                    placeholder="Search..." 
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Categories */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Categories</label>
                <div className="space-y-1">
                  {categories.map(category => (
                    <Button 
                      key={category} 
                      variant={selectedCategory === category ? "default" : "ghost"} 
                      className={`w-full justify-start ${selectedCategory === category ? 'bg-eco-green hover:bg-eco-green-dark' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
              
              {/* More filters */}
              <div className="pt-2">
                <Button variant="outline" className="w-full">
                  <SlidersHorizontal className="h-4 w-4 mr-2" /> More Filters
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Products grid */}
          <div className="lg:col-span-3 space-y-6">
            {/* View controls */}
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {filteredProducts.length} products
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  variant={viewMode === 'grid' ? "default" : "outline"} 
                  size="icon"
                  className={viewMode === 'grid' ? 'bg-eco-green hover:bg-eco-green-dark' : ''}
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button 
                  variant={viewMode === 'list' ? "default" : "outline"} 
                  size="icon"
                  className={viewMode === 'list' ? 'bg-eco-green hover:bg-eco-green-dark' : ''}
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Product display - Grid or List view */}
            {filteredProducts.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative h-40 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300" 
                        />
                        {product.stock < 15 && (
                          <Badge variant="destructive" className="absolute top-2 left-2">
                            Low Stock
                          </Badge>
                        )}
                      </div>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-base">{product.name}</CardTitle>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => toggleFavorite(product.id)}
                          >
                            <Heart className={favorites.includes(product.id) ? "h-5 w-5 fill-red-500 text-red-500" : "h-5 w-5"} />
                          </Button>
                        </div>
                        <div className="flex items-center space-x-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{product.rating}</span>
                          <span className="text-gray-500">({product.reviews})</span>
                        </div>
                      </CardHeader>
                      <CardContent className="py-0">
                        <CardDescription className="text-xs line-clamp-2 mb-2">{product.description}</CardDescription>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg font-bold">${product.price}</span>
                          <Separator orientation="vertical" className="h-4" />
                          <span className="text-sm text-eco-green font-medium">{product.ecoPointsPrice} Points</span>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-2">
                        <Button 
                          className="w-full bg-eco-green hover:bg-eco-green-dark"
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map(product => (
                    <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-48 h-40">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div className="flex-1 p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-lg">{product.name}</h3>
                              <div className="flex items-center space-x-1 text-sm mb-2">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{product.rating}</span>
                                <span className="text-gray-500">({product.reviews} reviews)</span>
                              </div>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => toggleFavorite(product.id)}
                            >
                              <Heart className={favorites.includes(product.id) ? "h-5 w-5 fill-red-500 text-red-500" : "h-5 w-5"} />
                            </Button>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                          
                          <div className="flex flex-wrap gap-1 mb-4">
                            {product.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold">${product.price}</span>
                              <Separator orientation="vertical" className="h-4" />
                              <span className="text-sm text-eco-green font-medium">{product.ecoPointsPrice} Points</span>
                            </div>
                            <Button 
                              onClick={() => addToCart(product)}
                              className="bg-eco-green hover:bg-eco-green-dark"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <Card className="p-8 text-center">
                <AlertCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium mb-2">No Products Found</h3>
                <p className="text-gray-500 mb-4">
                  We couldn't find any products matching your search criteria.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All Products');
                  }}
                >
                  Clear Filters
                </Button>
              </Card>
            )}
          </div>
        </div>
        
        {/* Educational section */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">Sustainable Shopping Guide</h2>
          
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="bg-eco-green/10 p-4 rounded-full mb-4">
                    <BookOpen className="h-8 w-8 text-eco-green" />
                  </div>
                  <h3 className="font-medium text-lg mb-2">Understanding Plastic Alternatives</h3>
                  <p className="text-sm text-gray-600">
                    Learn about different eco-friendly materials that replace traditional plastics
                    and their environmental impact.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center p-4">
                  <div className="bg-eco-blue/10 p-4 rounded-full mb-4">
                    <Tag className="h-8 w-8 text-eco-blue" />
                  </div>
                  <h3 className="font-medium text-lg mb-2">Reading Eco-Labels</h3>
                  <p className="text-sm text-gray-600">
                    How to interpret environmental certifications and labels to make
                    truly sustainable purchasing decisions.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center p-4">
                  <div className="bg-amber-100 p-4 rounded-full mb-4">
                    <Star className="h-8 w-8 text-amber-500" />
                  </div>
                  <h3 className="font-medium text-lg mb-2">Product Lifecycle Analysis</h3>
                  <p className="text-sm text-gray-600">
                    Why considering the full lifecycle of products matters 
                    for minimizing environmental impact.
                  </p>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <Button className="bg-eco-green hover:bg-eco-green-dark">
                  View Complete Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;