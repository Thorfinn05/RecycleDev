
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/contexts/UserContext';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  onSnapshot,
  deleteDoc,
  arrayUnion,
  arrayRemove,
  Timestamp,
  writeBatch
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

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
  
  // Calculate cart totals
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalEcoPoints = cart.reduce((total, item) => total + (item.ecoPointsPrice * item.quantity), 0);
  
  // Set up listeners for the cart when the user changes
  useEffect(() => {
    if (!user) {
      // If no user, use local storage cart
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
    console.log("Setting up cart listener for user:", user.uid);
    
    // Set up real-time listener for the user's cart
    try {
      if (!db) {
        console.error("Firestore instance is not available");
        toast({
          title: "Connection Error",
          description: "Could not connect to the database",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }
      
      const cartRef = collection(db, "users", user.uid, "cart");
      
      const unsubscribe = onSnapshot(cartRef, (snapshot) => {
        const cartItems: CartItem[] = [];
        snapshot.forEach((doc) => {
          cartItems.push(doc.data() as CartItem);
        });
        
        console.log("Cart updated:", cartItems.length, "items");
        setCart(cartItems);
        setIsLoading(false);
      }, (error) => {
        console.error("Error getting cart:", error);
        toast({
          title: "Error",
          description: "Failed to load your shopping cart",
          variant: "destructive",
        });
        setIsLoading(false);
      });
      
      return () => unsubscribe();
    } catch (error) {
      console.error("Error setting up cart listener:", error);
      setIsLoading(false);
      return () => {};
    }
  }, [user, toast]);
  
  // Save cart to local storage when it changes (for non-authenticated users)
  useEffect(() => {
    if (!user && cart.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
      console.log("Cart saved to localStorage", cart.length, "items");
    }
  }, [cart, user]);
  
  // Add item to cart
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
        // For authenticated users, save to Firestore
        if (!db) {
          console.error("Firestore instance is not available");
          throw new Error("Firestore instance is not available");
        }
        
        console.log("Adding to Firestore cart for user:", user.uid);
        const cartItemRef = doc(db, "users", user.uid, "cart", item.id.toString());
        
        // Check if item already exists
        const docSnap = await getDoc(cartItemRef);
        
        if (docSnap.exists()) {
          // Update existing item quantity
          const existingItem = docSnap.data() as CartItem;
          await updateDoc(cartItemRef, {
            quantity: existingItem.quantity + quantity
          });
          console.log("Updated quantity for existing item in cart");
        } else {
          // Add new item
          await setDoc(cartItemRef, {
            ...item,
            addedAt: Timestamp.now()
          });
          console.log("Added new item to cart");
        }
      } else {
        // For non-authenticated users, update local state
        console.log("Adding to local storage cart");
        setCart(prevCart => {
          const existingItemIndex = prevCart.findIndex(i => i.id === item.id);
          
          if (existingItemIndex >= 0) {
            // Update existing item
            const updatedCart = [...prevCart];
            updatedCart[existingItemIndex].quantity += quantity;
            return updatedCart;
          } else {
            // Add new item
            return [...prevCart, item];
          }
        });
      }
      
      toast({
        title: "Added to Cart",
        description: `${item.name} has been added to your cart`,
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  // Remove item from cart
  const removeFromCart = async (productId: number) => {
    console.log("Removing from cart, product ID:", productId);
    try {
      if (user) {
        // For authenticated users, remove from Firestore
        const cartItemRef = doc(db, "users", user.uid, "cart", productId.toString());
        await deleteDoc(cartItemRef);
        console.log("Item removed from Firestore cart");
      } else {
        // For non-authenticated users, update local state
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
  
  // Update item quantity
  const updateQuantity = async (productId: number, quantity: number) => {
    console.log("Updating quantity for product ID:", productId, "to", quantity);
    try {
      if (quantity <= 0) {
        return removeFromCart(productId);
      }
      
      if (user) {
        // For authenticated users, update in Firestore
        const cartItemRef = doc(db, "users", user.uid, "cart", productId.toString());
        await updateDoc(cartItemRef, { quantity });
        console.log("Quantity updated in Firestore");
      } else {
        // For non-authenticated users, update local state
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
  
  // Clear entire cart
  const clearCart = async () => {
    console.log("Clearing cart");
    try {
      if (user) {
        // Delete each item in the user's cart
        const batch = writeBatch(db);
        
        cart.forEach(item => {
          const itemRef = doc(db, "users", user.uid, "cart", item.id.toString());
          batch.delete(itemRef);
        });
        
        await batch.commit();
        console.log("Firestore cart cleared with batch operation");
      } else {
        // For non-authenticated users, just clear the local state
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