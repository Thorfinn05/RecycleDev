
import { supabase } from './supabase';
import { v4 as uuidv4 } from 'uuid';

// Helper function to generate unique IDs
export const generateId = () => uuidv4();

// User related functions
export const getUserData = async (userId: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data;
};

export const createUserProfile = async (userId: string, userData: any) => {
  const { error } = await supabase
    .from('users')
    .insert([{ id: userId, ...userData, created_at: new Date().toISOString() }]);
  
  if (error) throw error;
  return true;
};

export const updateUserProfile = async (userId: string, updates: any) => {
  const { error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId);
  
  if (error) throw error;
  return true;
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
  const { data, error } = await supabase
    .from('cart_items')
    .select('*')
    .eq('user_id', userId);
  
  if (error) throw error;
  return data || [];
};

export const addCartItem = async (userId: string, item: any) => {
  // Check if item already exists
  const { data: existingItems, error: fetchError } = await supabase
    .from('cart_items')
    .select('*')
    .eq('user_id', userId)
    .eq('product_id', item.id);
  
  if (fetchError) throw fetchError;
  
  if (existingItems && existingItems.length > 0) {
    // Update quantity of existing item
    const existingItem = existingItems[0];
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: existingItem.quantity + item.quantity })
      .eq('id', existingItem.id);
    
    if (error) throw error;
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
    
    if (error) throw error;
    return data[0].id;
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