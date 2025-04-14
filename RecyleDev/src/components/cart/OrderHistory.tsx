
import React, { useEffect, useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc,
  updateDoc,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Truck, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  ecoPointsPrice: number;
  quantity: number;
  image: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  ecoPointsUsed: number;
  paymentMethod: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  } | null;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrders, setExpandedOrders] = useState<string[]>([]);
  const { user } = useUser();
  const { toast } = useToast();
  
  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    
    // Set up real-time listener for orders
    const ordersRef = collection(db, "users", user.uid, "orders");
    const ordersQuery = query(ordersRef, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
      const ordersList: Order[] = [];
      snapshot.forEach((doc) => {
        ordersList.push({
          id: doc.id,
          ...doc.data()
        } as Order);
      });
      
      setOrders(ordersList);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching orders:", error);
      toast({
        title: "Error",
        description: "Failed to load your order history",
        variant: "destructive",
      });
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [user, toast]);
  
  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrders(prev => {
      if (prev.includes(orderId)) {
        return prev.filter(id => id !== orderId);
      } else {
        return [...prev, orderId];
      }
    });
  };
  
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'shipped':
        return <Truck className="h-4 w-4 text-blue-500" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };
  
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const formatDate = (timestamp: Timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-eco-green"></div>
        <p className="ml-2">Loading your orders...</p>
      </div>
    );
  }
  
  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium mb-2">No orders yet</h3>
          <p className="text-sm text-gray-500">
            When you make a purchase, your orders will appear here.
          </p>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <div className="space-y-4">
      {orders.map(order => (
        <Card key={order.id} className="overflow-hidden">
          <CardHeader className="pb-3 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <div>
                <CardTitle className="text-base">Order #{order.id.slice(-8)}</CardTitle>
                <div className="text-xs text-gray-500 mt-1">
                  Placed on {formatDate(order.createdAt)}
                </div>
              </div>
              <div className="flex items-center mt-2 sm:mt-0">
                <Badge className={`flex items-center ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="ml-1 capitalize">{order.status}</span>
                </Badge>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="ml-2"
                  onClick={() => toggleOrderExpand(order.id)}
                >
                  {expandedOrders.includes(order.id) ? 
                    <ChevronUp className="h-4 w-4" /> : 
                    <ChevronDown className="h-4 w-4" />
                  }
                </Button>
              </div>
            </div>
          </CardHeader>
          
          {expandedOrders.includes(order.id) && (
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Items</h4>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="h-12 w-12 rounded overflow-hidden flex-shrink-0">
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
                          {order.paymentMethod === 'card' ? (
                            <div className="font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                          ) : (
                            <div className="text-xs text-eco-green">{item.ecoPointsPrice * item.quantity} Points</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Payment</h4>
                    <div className="text-sm">
                      <div>Method: {order.paymentMethod === 'card' ? 'Credit Card' : 'Eco-Points'}</div>
                      {order.paymentMethod === 'card' ? (
                        <div>Total: ${order.subtotal.toFixed(2)}</div>
                      ) : (
                        <div>Points used: {order.ecoPointsUsed}</div>
                      )}
                    </div>
                  </div>
                  
                  {order.shippingAddress && (
                    <div>
                      <h4 className="text-sm font-medium mb-2">Shipping Address</h4>
                      <div className="text-sm">
                        <div>{order.shippingAddress.name}</div>
                        <div>{order.shippingAddress.address}</div>
                        <div>
                          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
};

export default OrderHistory;