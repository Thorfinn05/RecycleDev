
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/contexts/UserContext';
import { supabase } from '@/lib/supabase';
import {
  fetchUserCart,
  addCartItem,
  removeCartItem,
  updateCartItemQuantity,
  clearCart as clearUserCart,
  ensureUserExists
} from '@/lib/supabaseUtils';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  ecoPointsPrice: number;
  quantity: number;
  image: string;
}

interface CartContextType {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  totalEcoPoints: number;
  addToCart: (product: any, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useUser();
  
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalEcoPoints = cart.reduce((total, item) => total + (item.ecoPointsPrice * item.quantity), 0);
  
  useEffect(() => {
    if (!user) {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          setCart(JSON.parse(savedCart));
        } catch (error) {
          console.error("Error parsing cart from localStorage:", error);
          setCart([]);
        }
      } else {
        setCart([]);
      }
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    
    const fetchCart = async () => {
      try {
        // Ensure the user exists in our Supabase database
        await ensureUserExists(user.uid, {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL
        });
        
        const cartItems = await fetchUserCart(user.uid);
        
        const transformedItems = cartItems.map(item => ({
          id: item.product_id,
          name: item.name,
          price: item.price,
          ecoPointsPrice: item.eco_points_price,
          quantity: item.quantity,
          image: item.image
        }));
        
        setCart(transformedItems);
      } catch (error) {
        console.error("Error fetching cart:", error);
        toast({
          title: "Error",
          description: "Failed to load your shopping cart",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchCart();
    
    const channel = supabase
      .channel('cart-changes')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'cart_items',
        filter: `user_id=eq.${user.uid}`
      }, () => {
        fetchCart();
      })
      .subscribe();
    
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, toast]);
  
  useEffect(() => {
    if (!user && cart.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, user]);
  
  const addToCart = async (product: any, quantity = 1) => {
    console.log("Adding to cart:", product, "quantity:", quantity);
    try {
      if (!product || !product.id) {
        console.error("Invalid product data:", product);
        toast({
          title: "Error",
          description: "Invalid product data",
          variant: "destructive",
        });
        return;
      }
      
      const item: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        ecoPointsPrice: product.ecoPointsPrice || 0,
        quantity,
        image: product.image
      };
      
      if (user) {
        try {
          await addCartItem(user.uid, {
            id: product.id,
            name: product.name,
            price: product.price,
            ecoPointsPrice: product.ecoPointsPrice || 0,
            quantity,
            image: product.image
          });
          console.log("Added to Supabase cart");
          
          toast({
            title: "Added to Cart",
            description: `${item.name} has been added to your cart`,
          });
        } catch (error) {
          console.error("Error adding to Supabase cart:", error);
          toast({
            title: "Error",
            description: "Failed to add item to cart. Please try again.",
            variant: "destructive",
          });
        }
      } else {
        setCart(prevCart => {
          const existingItemIndex = prevCart.findIndex(i => i.id === item.id);
          
          if (existingItemIndex >= 0) {
            const updatedCart = [...prevCart];
            updatedCart[existingItemIndex].quantity += quantity;
            return updatedCart;
          } else {
            return [...prevCart, item];
          }
        });
        console.log("Adding to local storage cart");
        
        toast({
          title: "Added to Cart",
          description: `${item.name} has been added to your cart`,
        });
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  const removeFromCart = async (productId: number) => {
    console.log("Removing from cart, product ID:", productId);
    try {
      if (user) {
        await removeCartItem(user.uid, productId);
        console.log("Item removed from Supabase cart");
      } else {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
        console.log("Item removed from local storage cart");
      }
      
      toast({
        title: "Removed from Cart",
        description: "Item has been removed from your cart",
      });
    } catch (error) {
      console.error("Error removing from cart:", error);
      toast({
        title: "Error",
        description: "Failed to remove item from cart",
        variant: "destructive",
      });
    }
  };
  
  const updateQuantity = async (productId: number, quantity: number) => {
    console.log("Updating quantity for product ID:", productId, "to", quantity);
    try {
      if (quantity <= 0) {
        return removeFromCart(productId);
      }
      
      if (user) {
        await updateCartItemQuantity(user.uid, productId, quantity);
        console.log("Quantity updated in Supabase");
      } else {
        setCart(prevCart => 
          prevCart.map(item => 
            item.id === productId 
              ? { ...item, quantity } 
              : item
          )
        );
        console.log("Quantity updated in local storage");
      }
    } catch (error) {
      console.error("Error updating cart quantity:", error);
      toast({
        title: "Error",
        description: "Failed to update item quantity",
        variant: "destructive",
      });
    }
  };
  
  const clearCart = async () => {
    console.log("Clearing cart");
    try {
      if (user) {
        await clearUserCart(user.uid);
        console.log("Supabase cart cleared");
      } else {
        setCart([]);
        localStorage.removeItem('cart');
        console.log("Local storage cart cleared");
      }
      
      toast({
        title: "Cart Cleared",
        description: "All items have been removed from your cart",
      });
    } catch (error) {
      console.error("Error clearing cart:", error);
      toast({
        title: "Error",
        description: "Failed to clear your cart",
        variant: "destructive",
      });
    }
  };
  
  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        totalItems, 
        subtotal, 
        totalEcoPoints,
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart,
        isLoading
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};