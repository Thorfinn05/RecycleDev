
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, ShoppingBag, Tag, Award, ArrowUpRight, Package, Leaf } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/contexts/UserContext';

const StatCard = ({ title, value, icon, color }: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) => (
  <Card>
    <CardContent className="p-6 flex justify-between items-center">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
      <div className={`p-3 rounded-full ${color}`}>
        {icon}
      </div>
    </CardContent>
  </Card>
);

const ActionCard = ({ title, description, icon, linkText, linkUrl, color }: {
  title: string;
  description: string;
  icon: React.ReactNode;
  linkText: string;
  linkUrl: string;
  color: string;
}) => (
  <Card className="overflow-hidden">
    <div className={`${color} h-1.5`} />
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <div className={`p-2 rounded-full ${color.replace('bg-', 'bg-').replace('-600', '-100')} ${color.replace('bg-', 'text-')}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4">
        <Link to={linkUrl} className={`flex items-center text-sm font-medium ${color.replace('bg-', 'text-')}`}>
          {linkText} <ArrowUpRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </CardContent>
  </Card>
);

const ProductCard = ({ name, image, price }: {
  name: string;
  image: string;
  price: string;
}) => (
  <Card className="overflow-hidden">
    <div className="relative h-48">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <CardContent className="p-4">
      <h3 className="font-medium text-base">{name}</h3>
      <div className="flex justify-between items-center mt-2">
        <p className="text-eco-green font-medium">{price}</p>
        <Button variant="outline" size="sm" className="h-8">View</Button>
      </div>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const { user, loading, userData } = useUser();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  // Mock data for products that will stay constant
  const ecoProducts = [
    {
      name: "Recycled Bamboo Water Bottle",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJlY3ljbGVkJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
      price: "$24.99"
    },
    {
      name: "Eco-friendly Tote Bag",
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG90ZSUyMGJhZ3xlbnwwfHwwfHx8MA%3D%3D",
      price: "$19.99"
    },
    {
      name: "Recycled Plastic Planters",
      image: "https://images.unsplash.com/photo-1463320898484-cdee8141c787?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGxhbnRlcnN8ZW58MHx8MHx8fDA%3D",
      price: "$15.99"
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  // Calculate weekly progress percentage
  const weeklyProgressPercentage = userData ? 
    Math.min(100, Math.round((userData.weeklyItems / userData.weeklyGoal) * 100)) : 0;

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* Stats section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            title="Total Items Recycled" 
            value={userData?.totalItemsRecycled || 0} 
            icon={<Package className="h-5 w-5 text-white" />} 
            color="bg-eco-green text-white" 
          />
          <StatCard 
            title="Eco Points Earned" 
            value={userData?.ecoPoints || 0} 
            icon={<Award className="h-5 w-5 text-white" />} 
            color="bg-eco-blue text-white" 
          />
          <StatCard 
            title="Available Coupons" 
            value={userData?.availableCoupons || 0} 
            icon={<Tag className="h-5 w-5 text-white" />} 
            color="bg-amber-500 text-white" 
          />
          <StatCard 
            title="Environmental Impact" 
            value={`${userData?.co2Saved || 0}kg CO₂`} 
            icon={<Leaf className="h-5 w-5 text-white" />} 
            color="bg-eco-green-dark text-white" 
          />
        </div>

        {/* Weekly progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Weekly Recycling Goal</CardTitle>
            <CardDescription>Track your progress toward your weekly recycling target</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm font-medium">{weeklyProgressPercentage}%</span>
              </div>
              <Progress value={weeklyProgressPercentage} className="h-2" />
              <p className="text-sm text-muted-foreground">
                You've recycled {userData?.weeklyItems || 0} items this week. Keep going to reach your goal of {userData?.weeklyGoal || 10} items!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ActionCard 
            title="Scan New Item" 
            description="Use AI to identify and classify plastic waste"
            icon={<Camera className="h-5 w-5" />}
            linkText="Start Scanning"
            linkUrl="/scan"
            color="bg-eco-green" 
          />
          <ActionCard 
            title="Browse Marketplace" 
            description="Buy or sell recycled materials and eco-products"
            icon={<ShoppingBag className="h-5 w-5" />}
            linkText="Visit Marketplace"
            linkUrl="/marketplace"
            color="bg-eco-blue" 
          />
          <ActionCard 
            title="Use Your Coupons" 
            description="Redeem rewards earned from recycling activities"
            icon={<Tag className="h-5 w-5" />}
            linkText="View Coupons"
            linkUrl="/profile"
            color="bg-amber-600" 
          />
        </div>

        {/* Eco Tip */}
        <Card className="mb-8 bg-gradient-to-r from-eco-green-light/20 to-eco-blue-light/20 border-0">
          <CardContent className="p-6">
            <div className="flex items-start">
              <div className="bg-white p-2 rounded-full mr-4">
                <Leaf className="h-5 w-5 text-eco-green" />
              </div>
              <div>
                <h3 className="font-medium text-lg mb-1">Eco Tip of the Day</h3>
                <p className="text-gray-700">
                  Rinse plastic containers before recycling to avoid contamination. 
                  Remove caps and lids as they're often made from different types of plastic.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Products */}
        <h2 className="text-xl font-semibold mb-4">Featured Eco Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {ecoProducts.map((product, index) => (
            <ProductCard 
              key={index}
              name={product.name}
              image={product.image}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;