import { supabase } from './supabase';
import { v4 as uuidv4 } from 'uuid';

// Helper function to generate unique IDs
export const generateId = () => uuidv4();

// Ensure user exists in Supabase
export const ensureUserExists = async (userId: string, userData: any = {}) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId)
      .single();
    
    if (error || !data) {
      // User doesn't exist in Supabase, create them
      await createUserProfile(userId, userData);
      return true;
    }
    
    return true;
  } catch (error) {
    console.error("Error ensuring user exists:", error);
    return false;
  }
};

// User related functions
export const getUserData = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) {
      console.error("Error fetching user data:", error);
      throw error;
    }
    
    return data;
  } catch (error) {
    console.error("Error in getUserData:", error);
    throw error;
  }
};

export const createUserProfile = async (userId: string, userData: any) => {
  try {
    const { error } = await supabase
      .from('users')
      .insert([{ 
        id: userId, 
        ...userData, 
        created_at: new Date().toISOString(),
        badges: [
          { id: '1', name: 'Recycling Rookie', description: 'Recycled your first 10 items', icon: '🌱', earned: false },
          { id: '2', name: 'Community Contributor', description: 'Made 5 posts in the community', icon: '👥', earned: false },
          { id: '3', name: 'Plastic Pro', description: 'Correctly identified 20 plastic types', icon: '🔍', earned: false },
          { id: '4', name: 'Earth Defender', description: 'Prevented 10kg of CO2 emissions', icon: '🌍', earned: false },
          { id: '5', name: 'Marketplace Maven', description: 'Made your first marketplace transaction', icon: '🛒', earned: false },
          { id: '6', name: 'Eco Educator', description: 'Completed all learning modules', icon: '📚', earned: false },
        ]
      }]);
    
    if (error) {
      console.error("Error creating user profile:", error);
      throw error;
    }
    
    return true;
  } catch (error) {
    console.error("Error in createUserProfile:", error);
    throw error;
  }
};

export const updateUserProfile = async (userId: string, updates: any) => {
  try {
    // Ensure user exists before updating
    await ensureUserExists(userId);
    
    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId);
    
    if (error) {
      console.error("Error updating user profile:", error);
      throw error;
    }
    
    return true;
  } catch (error) {
    console.error("Error in updateUserProfile:", error);
    throw error;
  }
};

export const getUserRecyclingHistory = async (userId: string, limit: number = 50) => {
  const { data, error } = await supabase
    .from('recycling_history')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data || [];
};

export const addRecyclingItem = async (userId: string, itemData: any) => {
  const itemId = generateId();
  const { error } = await supabase
    .from('recycling_history')
    .insert([{ 
      id: itemId,
      user_id: userId,
      ...itemData,
      date: new Date().toISOString()
    }]);
  
  if (error) throw error;
  return itemId;
};

export const updateUserEcoPoints = async (userId: string, pointsDelta: number) => {
  // First get current points
  const { data: userData, error: fetchError } = await supabase
    .from('users')
    .select('eco_points')
    .eq('id', userId)
    .single();
  
  if (fetchError) throw fetchError;
  
  // Calculate new points
  const newPoints = (userData?.eco_points || 0) + pointsDelta;
  
  // Update points
  const { error } = await supabase
    .from('users')
    .update({ eco_points: newPoints })
    .eq('id', userId);
  
  if (error) throw error;
  return newPoints;
};

// Cart related functions
export const fetchUserCart = async (userId: string) => {
  try {
    // Ensure user exists before fetching cart
    await ensureUserExists(userId);
    
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId);
    
    if (error) {
      console.error("Error fetching user cart:", error);
      throw error;
    }
    
    return data || [];
  } catch (error) {
    console.error("Error in fetchUserCart:", error);
    throw error;
  }
};

export const addCartItem = async (userId: string, item: any) => {
  try {
    // Ensure user exists before adding cart item
    await ensureUserExists(userId);
    
    // Check if item already exists
    const { data: existingItems, error: fetchError } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', item.id);
    
    if (fetchError) {
      console.error("Error checking existing cart items:", fetchError);
      throw fetchError;
    }
    
    if (existingItems && existingItems.length > 0) {
      // Update quantity of existing item
      const existingItem = existingItems[0];
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: existingItem.quantity + item.quantity })
        .eq('id', existingItem.id);
      
      if (error) {
        console.error("Error updating cart item:", error);
        throw error;
      }
      
      return existingItem.id;
    } else {
      // Add new item
      const { data, error } = await supabase
        .from('cart_items')
        .insert({
          id: generateId(),
          user_id: userId,
          product_id: item.id,
          name: item.name,
          price: item.price,
          eco_points_price: item.ecoPointsPrice || 0,
          quantity: item.quantity,
          image: item.image,
          added_at: new Date().toISOString()
        })
        .select();
      
      if (error) {
        console.error("Error adding cart item:", error);
        throw error;
      }
      
      return data[0].id;
    }
  } catch (error) {
    console.error("Error in addCartItem:", error);
    throw error;
  }
};

export const removeCartItem = async (userId: string, productId: number) => {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', userId)
    .eq('product_id', productId);
  
  if (error) throw error;
  return true;
};

export const updateCartItemQuantity = async (userId: string, productId: number, quantity: number) => {
  const { error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('user_id', userId)
    .eq('product_id', productId);
  
  if (error) throw error;
  return true;
};

export const clearCart = async (userId: string) => {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', userId);
  
  if (error) throw error;
  return true;
};

// Order related functions
export const createOrder = async (userId: string, orderData: any) => {
  const orderId = generateId();
  
  // Create order
  const { error: orderError } = await supabase
    .from('orders')
    .insert({
      id: orderId,
      user_id: userId,
      ...orderData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  
  if (orderError) throw orderError;
  
  // Add order items
  if (orderData.items && orderData.items.length > 0) {
    const orderItems = orderData.items.map((item: any) => ({
      id: generateId(),
      order_id: orderId,
      product_id: item.id,
      name: item.name,
      price: item.price,
      eco_points_price: item.ecoPointsPrice,
      quantity: item.quantity,
      image: item.image
    }));
    
    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);
    
    if (itemsError) throw itemsError;
  }
  
  return orderId;
};

export const getOrderById = async (userId: string, orderId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .eq('user_id', userId)
    .single();
  
  if (error) throw error;
  return data;
};

export const getUserOrders = async (userId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};