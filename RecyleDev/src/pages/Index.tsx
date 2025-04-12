
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Users, ShoppingBag, BarChart, Award, Recycle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const FeatureCard = ({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string 
}) => {
  return (
    <Card className="border-0 shadow-md hover:shadow-lg transition-all">
      <CardContent className="p-6">
        <div className="mb-4 text-eco-green bg-eco-green-light/10 w-12 h-12 flex items-center justify-center rounded-lg">
          {icon}
        </div>
        <h3 className="text-lg font-medium mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
      </CardContent>
    </Card>
  );
};

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-eco-green-light/10 to-eco-blue-light/5 py-16 md:py-24">
        <div className="eco-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-eco-green-dark">
                AI-Powered Plastic Recycling Assistant
              </h1>
              <p className="text-xl mb-6 text-gray-700 dark:text-gray-300 max-w-lg">
                Join the movement to reduce plastic waste through smart detection, 
                community engagement, and sustainable solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/login">
                  <Button className="bg-eco-green hover:bg-eco-green-dark text-white px-6 py-6 rounded-md">
                    Get Started <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
                <Button variant="outline" className="border-eco-green text-eco-green hover:bg-eco-green/10 px-6 py-6 rounded-md">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="flex justify-center animate-slide-up">
              <img 
                src="https://images.unsplash.com/photo-1611284446993-381f8f4c3435?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3" 
                alt="Plastic recycling" 
                className="rounded-lg shadow-lg max-w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="eco-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How RecycleMate Works</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our platform combines AI technology, community engagement, and marketplace solutions to create a comprehensive recycling ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Camera size={24} />}
              title="AI Plastic Scanner"
              description="Upload images of plastic items to instantly identify plastic type, recyclability status, and environmental impact."
            />
            <FeatureCard
              icon={<Users size={24} />}
              title="Community Platform"
              description="Share your recycling journey, connect with like-minded eco-warriors, and inspire others with your actions."
            />
            <FeatureCard
              icon={<ShoppingBag size={24} />}
              title="Eco-Marketplace"
              description="Buy and sell recycled plastic materials or shop for eco-friendly products made from recycled materials."
            />
            <FeatureCard
              icon={<BarChart size={24} />}
              title="Impact Dashboard"
              description="Track your recycling metrics, visualize your environmental impact, and set personal goals."
            />
            <FeatureCard
              icon={<Award size={24} />}
              title="Rewards & Coupons"
              description="Earn eco-coupons and rewards for your recycling efforts, redeemable in our eco-store."
            />
            <FeatureCard
              icon={<Recycle size={24} />}
              title="Educational Resources"
              description="Access guides, videos, and quizzes to enhance your knowledge about sustainable practices."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-eco-green py-16">
        <div className="eco-container">
          <div className="text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Join the RecycleMate Community Today</h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Be part of the solution to plastic pollution. Start your recycling journey with RecycleMate and make a real difference.
            </p>
            <Link to="/login">
              <Button className="bg-white text-eco-green-dark hover:bg-gray-100 px-6 py-6 rounded-md">
                Sign Up Now <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
