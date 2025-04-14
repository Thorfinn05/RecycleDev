
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useCart } from './CartContext';
import { useUser } from '@/contexts/UserContext';
import { CreditCard, WalletCards, Truck, CheckCircle, Loader2 } from 'lucide-react';
import { 
  collection, 
  addDoc, 
  serverTimestamp,
  updateDoc,
  increment,
  doc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface CheckoutProps {
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onSuccess }) => {
  const { cart, subtotal, totalEcoPoints, clearCart } = useCart();
  const { user, userData, refreshUserData } = useUser();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'points'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to complete your purchase",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }
    
    if (cart.length === 0) {
      toast({
        title: "Empty cart",
        description: "Your cart is empty",
        variant: "destructive",
      });
      return;
    }
    
    if (paymentMethod === 'points' && (userData?.ecoPoints || 0) < totalEcoPoints) {
      toast({
        title: "Insufficient Eco-Points",
        description: `You need ${totalEcoPoints} points but only have ${userData?.ecoPoints}`,
        variant: "destructive",
      });
      return;
    }
    
    // Validate form
    if (paymentMethod === 'card') {
      if (!formData.name || !formData.address || !formData.city || 
          !formData.state || !formData.zip || !formData.cardNumber || 
          !formData.expDate || !formData.cvv) {
        toast({
          title: "Missing information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    }
    
    setIsProcessing(true);
    
    try {
      // Create order in Firestore
      const orderRef = collection(db, "users", user.uid, "orders");
      
      const orderData = {
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          ecoPointsPrice: item.ecoPointsPrice,
          quantity: item.quantity,
          image: item.image
        })),
        subtotal: paymentMethod === 'card' ? subtotal : 0,
        ecoPointsUsed: paymentMethod === 'points' ? totalEcoPoints : 0,
        paymentMethod,
        shippingAddress: paymentMethod === 'card' ? {
          name: formData.name,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip
        } : null,
        status: "processing",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      const docRef = await addDoc(orderRef, orderData);
      
      // If using points, deduct them from user's account
      if (paymentMethod === 'points') {
        const userDocRef = doc(db, "users", user.uid);
        await updateDoc(userDocRef, {
          ecoPoints: increment(-totalEcoPoints)
        });
        
        // Refresh user data to update points
        await refreshUserData();
      }
      
      // Clear the cart
      await clearCart();
      
      // Show success toast
      toast({
        title: "Order Placed!",
        description: "Your order has been successfully placed",
      });
      
      // Call success callback
      onSuccess();
      
      // Artificial delay to simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        
        // Navigate to order confirmation page
        navigate(`/order-success?id=${docRef.id}`);
      }, 2000);
      
    } catch (error) {
      console.error("Error processing order:", error);
      setIsProcessing(false);
      toast({
        title: "Order Failed",
        description: "There was an error processing your order. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Checkout</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="card" onValueChange={(value) => setPaymentMethod(value as 'card' | 'points')}>
            <TabsList className="mb-4">
              <TabsTrigger value="card" className="flex items-center">
                <CreditCard className="h-4 w-4 mr-2" /> Credit Card
              </TabsTrigger>
              <TabsTrigger 
                value="points" 
                className="flex items-center"
                disabled={!userData || userData.ecoPoints < totalEcoPoints}
              >
                <WalletCards className="h-4 w-4 mr-2" /> Eco-Points ({userData?.ecoPoints || 0})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="card">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        name="email" 
                        type="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required
                        readOnly={!!user?.email}
                      />
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Shipping Address</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input 
                        id="address" 
                        name="address" 
                        value={formData.address} 
                        onChange={handleChange} 
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input 
                          id="city" 
                          name="city" 
                          value={formData.city} 
                          onChange={handleChange} 
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input 
                          id="state" 
                          name="state" 
                          value={formData.state} 
                          onChange={handleChange} 
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input 
                          id="zip" 
                          name="zip" 
                          value={formData.zip} 
                          onChange={handleChange} 
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Payment Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input 
                        id="cardNumber" 
                        name="cardNumber" 
                        placeholder="1234 5678 9012 3456" 
                        value={formData.cardNumber} 
                        onChange={handleChange} 
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expDate">Expiration Date</Label>
                        <Input 
                          id="expDate" 
                          name="expDate" 
                          placeholder="MM/YY" 
                          value={formData.expDate} 
                          onChange={handleChange} 
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input 
                          id="cvv" 
                          name="cvv" 
                          placeholder="123" 
                          value={formData.cvv} 
                          onChange={handleChange} 
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="points">
              <div className="space-y-4">
                <div className="bg-eco-green/10 p-4 rounded-lg">
                  <div className="flex items-center">
                    <WalletCards className="h-5 w-5 text-eco-green mr-2" />
                    <span className="font-medium">Pay with Eco-Points</span>
                  </div>
                  <p className="text-sm mt-2">
                    You have {userData?.ecoPoints || 0} Eco-Points available.
                    This purchase will use {totalEcoPoints} points.
                  </p>
                </div>
                
                {userData && userData.ecoPoints >= totalEcoPoints ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    <span>You have enough points for this purchase!</span>
                  </div>
                ) : (
                  <div className="text-red-500">
                    <p>You need {totalEcoPoints - (userData?.ecoPoints || 0)} more points for this purchase.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-2">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal ({cart.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax</span>
                <span>${(subtotal * 0.08).toFixed(2)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                {paymentMethod === 'card' ? (
                  <span>${(subtotal * 1.08).toFixed(2)}</span>
                ) : (
                  <span>{totalEcoPoints} Eco-Points</span>
                )}
              </div>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full mt-6 bg-eco-green hover:bg-eco-green-dark"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
              </>
            ) : (
              <>
                <Truck className="mr-2 h-4 w-4" /> Place Order
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Checkout;