
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/contexts/UserContext';
import { CheckCircle, ShoppingBag, Truck, Clock, FileText } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const OrderSuccess = () => {
  const [orderId, setOrderId] = useState<string | null>(null);
  const { user } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    setOrderId(id);
    
    if (!id) {
      toast({
        title: "Missing Order ID",
        description: "Order ID is missing from the URL",
        variant: "destructive",
      });
      
      // Redirect to profile after a delay
      setTimeout(() => {
        navigate('/profile');
      }, 3000);
    }
  }, [location, navigate, toast]);
  
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="eco-container py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="overflow-hidden">
          <div className="bg-eco-green h-2"></div>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-eco-green/10 p-3 rounded-full">
                <CheckCircle className="h-8 w-8 text-eco-green" />
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Order Confirmed!</CardTitle>
          </CardHeader>
          <CardContent className="text-center pb-2">
            <p className="text-gray-600 mb-6">
              Thank you for your order. We've received your purchase and will process it as soon as possible.
            </p>
            
            {orderId && (
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-gray-700 mb-2">Order Information</h3>
                <div className="text-sm">
                  <div className="mb-1">
                    <span className="text-gray-500">Order ID:</span> {orderId}
                  </div>
                  <div className="mb-1 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-eco-green mr-1" />
                    <span className="text-gray-500">Status:</span> Processing
                  </div>
                  <div className="flex items-center justify-center">
                    <Truck className="h-4 w-4 text-eco-green mr-1" />
                    <span className="text-gray-500">Estimated Delivery:</span> 3-5 business days
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                A confirmation email has been sent to your email address.
              </p>
              <p className="text-sm text-gray-600">
                You can track your order status in your profile.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-2 pt-2">
            <Button onClick={() => navigate('/profile')} variant="outline">
              <FileText className="h-4 w-4 mr-2" /> View Orders
            </Button>
            <Button onClick={() => navigate('/marketplace')} className="bg-eco-green hover:bg-eco-green-dark">
              <ShoppingBag className="h-4 w-4 mr-2" /> Continue Shopping
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default OrderSuccess;