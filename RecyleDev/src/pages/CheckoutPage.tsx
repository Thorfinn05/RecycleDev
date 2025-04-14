
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Card, 
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import { useUser } from '@/contexts/UserContext';
import Checkout from '@/components/cart/Checkout';

const CheckoutPage = () => {
  const { cart, totalItems, subtotal, clearCart } = useCart();
  const { user, loading } = useUser();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login?redirect=checkout');
    }
  }, [user, loading, navigate]);
  
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/marketplace');
    }
  }, [cart, navigate]);

  const handleCheckoutSuccess = () => {
    // This will be called when checkout is successful
    // Actual navigation is handled in the Checkout component
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-eco-green"></div>
        <p className="ml-2">Loading...</p>
      </div>
    );
  }
  
  if (cart.length === 0) {
    return (
      <div className="eco-container py-12">
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-6 pb-6 text-center">
            <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
            <p className="text-sm text-gray-500 mb-6">
              Add some eco-friendly products to your cart before checking out
            </p>
            <Button 
              className="bg-eco-green hover:bg-eco-green-dark"
              onClick={() => navigate('/marketplace')}
            >
              Browse Products
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="eco-container py-8">
      <div className="flex items-center mb-6">
        <Button 
          variant="ghost" 
          className="mr-4"
          onClick={() => navigate('/marketplace')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shopping
        </Button>
        <h1 className="text-2xl font-bold">Checkout</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Checkout onSuccess={handleCheckoutSuccess} />
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Order Summary
              </CardTitle>
              <CardDescription>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center">
                    <div className="h-16 w-16 rounded overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="h-full w-full object-cover" 
                      />
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                      <div className="text-xs text-eco-green">{item.ecoPointsPrice * item.quantity} Points</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex-col">
              <div className="w-full space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Shipping</span>
                  <span className="text-sm">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Tax (8%)</span>
                  <span className="text-sm">${(subtotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${(subtotal * 1.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-eco-green">
                  <span>Eco-Points Value</span>
                  <span>{cart.reduce((total, item) => total + (item.ecoPointsPrice * item.quantity), 0)} Points</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;