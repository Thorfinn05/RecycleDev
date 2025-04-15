
import { db } from '@/lib/firebase';
import { supabase } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

// Demo users for community posts
const demoUsers = [
  { 
    id: 'demo1', 
    name: 'Sarah Johnson', 
    avatar: 'https://i.pravatar.cc/150?img=1', 
    handle: '@eco_sarah' 
  },
  { 
    id: 'demo2', 
    name: 'Mike Chen', 
    avatar: 'https://i.pravatar.cc/150?img=3', 
    handle: '@mike_recycles' 
  },
  { 
    id: 'demo3', 
    name: 'Alex Rivera', 
    avatar: 'https://i.pravatar.cc/150?img=8', 
    handle: '@alex_eco' 
  },
  { 
    id: 'demo4', 
    name: 'Emma Wilson', 
    avatar: 'https://i.pravatar.cc/150?img=5', 
    handle: '@emma_eco' 
  },
  { 
    id: 'demo5', 
    name: 'David Kim', 
    avatar: 'https://i.pravatar.cc/150?img=12', 
    handle: '@david_green' 
  }
];

// Helper function to create ISO string dates for timestamps
const getTimestampIso = (hoursAgo = 0) => {
  const date = new Date();
  date.setHours(date.getHours() - hoursAgo);
  return date.toISOString();
};

// Demo community posts
const demoPosts = [
  {
    userId: 'demo1',
    user: demoUsers[0],
    content: 'Just scanned this PET bottle and found out it takes 450 years to decompose! Definitely recycling this one. #RecycleMate #SaveThePlanet',
    image: 'https://images.unsplash.com/photo-1605490573702-43132be9f394?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxhc3RpYyUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D',
    plasticType: 'PET',
    likes: 24,
    comments: 5,
    timestamp: getTimestampIso(2) // 2 hours ago
  },
  {
    userId: 'demo2',
    user: demoUsers[1],
    content: "Made these planters from old HDPE containers! Who says plastic waste can't be beautiful? #Upcycling #PlasticFree",
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRlcnN8ZW58MHx8MHx8fDA%3D',
    plasticType: 'HDPE',
    likes: 57,
    comments: 12,
    timestamp: getTimestampIso(5) // 5 hours ago
  },
  {
    userId: 'demo3',
    user: demoUsers[2],
    content: 'Beach cleanup day! Collected over 30 pounds of plastic waste. Most common items were bottle caps (PP) and food containers (PS). We need to do better! #CleanBeaches',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVhY2glMjBjbGVhbnVwfGVufDB8fDB8fHww',
    plasticType: 'Mixed',
    likes: 134,
    comments: 28,
    timestamp: getTimestampIso(24) // 1 day ago
  },
  {
    userId: 'demo4',
    user: demoUsers[3],
    content: 'Did you know that only 9% of all plastic ever produced has been recycled? 😱 The rest ends up in landfills or the ocean. Time to make better choices! #PlasticFacts #Sustainability',
    image: null,
    plasticType: null,
    likes: 89,
    comments: 15,
    timestamp: getTimestampIso(48) // 2 days ago
  },
  {
    userId: 'demo5',
    user: demoUsers[4],
    content: 'Check out this cool recycled art project made entirely from plastic bottle caps! Collecting different colors for months paid off. #RecycledArt #CreativeSustainability',
    image: 'https://images.unsplash.com/photo-1567016526105-22da7c13for0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVjeWNsZWQlMjBhcnR8ZW58MHx8MHx8fDA%3D',
    plasticType: 'Mixed',
    likes: 201,
    comments: 42,
    timestamp: getTimestampIso(72) // 3 days ago
  }
];

// Demo marketplace products
const demoProducts = [
  {
    id: 1,
    name: "Eco-Friendly Water Bottle",
    description: "Reusable water bottle made from recycled materials. Keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 24.99,
    ecoPointsPrice: 1200,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0ZXIlMjBib3R0bGV8ZW58MHx8MHx8fDA%3D",
    category: "Lifestyle",
    inStock: true,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Recycled Tote Bag",
    description: "Sturdy tote bag made from 100% recycled plastic bottles. Perfect for grocery shopping or daily use.",
    price: 18.99,
    ecoPointsPrice: 950,
    image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG90ZSUyMGJhZ3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Lifestyle",
    inStock: true,
    rating: 4.5,
  },
  {
    id: 3,
    name: "Bamboo Toothbrush Set",
    description: "Pack of 4 biodegradable bamboo toothbrushes with charcoal-infused bristles.",
    price: 12.99,
    ecoPointsPrice: 650,
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFtYm9vJTIwdG9vdGhicnVzaHxlbnwwfHwwfHx8MA%3D%3D",
    category: "Personal Care",
    inStock: true,
    rating: 4.2,
  },
  {
    id: 4,
    name: "Recycled Notebook",
    description: "A5 notebook made from 100% recycled paper with a recycled plastic cover.",
    price: 9.99,
    ecoPointsPrice: 500,
    image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bm90ZWJvb2t8ZW58MHx8MHx8fDA%3D",
    category: "Stationery",
    inStock: true,
    rating: 4.0,
  },
  {
    id: 5,
    name: "Solar Power Bank",
    description: "10,000mAh power bank with solar charging capability. Made with recycled plastic housing.",
    price: 39.99,
    ecoPointsPrice: 2000,
    image: "https://images.unsplash.com/photo-1593284283525-72af568b5808?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG93ZXIlMjBiYW5rfGVufDB8fDB8fHww",
    category: "Technology",
    inStock: true,
    rating: 4.6,
  },
  {
    id: 6,
    name: "Reusable Produce Bags",
    description: "Set of 8 mesh bags in various sizes for plastic-free grocery shopping.",
    price: 15.99,
    ecoPointsPrice: 800,
    image: "https://images.unsplash.com/photo-1575384043001-f37e0a8992e9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjZSUyMGJhZ3N8ZW58MHx8MHx8fDA%3D",
    category: "Home",
    inStock: true,
    rating: 4.3,
  }
];

// Demo orders for the order history
const demoOrders = [
  {
    id: 'ord001',
    items: [
      {
        id: 1,
        name: "Eco-Friendly Water Bottle",
        price: 24.99,
        ecoPointsPrice: 1200,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0ZXIlMjBib3R0bGV8ZW58MHx8MHx8fDA%3D",
      },
      {
        id: 3,
        name: "Bamboo Toothbrush Set",
        price: 12.99,
        ecoPointsPrice: 650,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFtYm9vJTIwdG9vdGhicnVzaHxlbnwwfHwwfHx8MA%3D%3D",
      }
    ],
    subtotal: 50.97,
    ecoPointsUsed: 0,
    paymentMethod: 'card',
    shippingAddress: {
      name: 'John Doe',
      address: '123 Green St',
      city: 'Ecoville',
      state: 'CA',
      zip: '90210'
    },
    status: 'delivered',
    createdAt: getTimestampIso(30 * 24), // 30 days ago
    updatedAt: getTimestampIso(25 * 24) // 25 days ago
  },
  {
    id: 'ord002',
    items: [
      {
        id: 2,
        name: "Recycled Tote Bag",
        price: 18.99,
        ecoPointsPrice: 950,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG90ZSUyMGJhZ3xlbnwwfHwwfHx8MA%3D%3D",
      }
    ],
    subtotal: 0,
    ecoPointsUsed: 950,
    paymentMethod: 'ecoPoints',
    shippingAddress: {
      name: 'John Doe',
      address: '123 Green St',
      city: 'Ecoville',
      state: 'CA',
      zip: '90210'
    },
    status: 'delivered',
    createdAt: getTimestampIso(15 * 24), // 15 days ago
    updatedAt: getTimestampIso(12 * 24) // 12 days ago
  },
  {
    id: 'ord003',
    items: [
      {
        id: 5,
        name: "Solar Power Bank",
        price: 39.99,
        ecoPointsPrice: 2000,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1593284283525-72af568b5808?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG93ZXIlMjBiYW5rfGVufDB8fDB8fHww",
      }
    ],
    subtotal: 39.99,
    ecoPointsUsed: 0,
    paymentMethod: 'card',
    shippingAddress: {
      name: 'John Doe',
      address: '123 Green St',
      city: 'Ecoville',
      state: 'CA',
      zip: '90210'
    },
    status: 'shipped',
    createdAt: getTimestampIso(3 * 24), // 3 days ago
    updatedAt: getTimestampIso(1 * 24) // 1 day ago
  }
];

// Function to seed the database with demo posts
export const seedCommunityPosts = async () => {
  try {
    console.log("Starting to seed community posts...");
    
    // Using Supabase to add posts
    for (let i = 0; i < demoPosts.length; i++) {
      const postId = uuidv4();
      const { error } = await supabase
        .from('posts')
        .insert({
          id: postId,
          ...demoPosts[i]
        });
      
      if (error) throw error;
    }
    
    console.log("Successfully seeded community posts!");
    return true;
  } catch (error) {
    console.error("Error seeding community posts:", error);
    return false;
  }
};

// Function to seed the database with marketplace products
export const seedMarketplaceProducts = async () => {
  try {
    console.log("Starting to seed marketplace products...");
    
    // Using Supabase to add products
    for (let i = 0; i < demoProducts.length; i++) {
      const { error } = await supabase
        .from('products')
        .insert({
          ...demoProducts[i],
          created_at: new Date().toISOString()
        });
      
      if (error) throw error;
    }
    
    console.log("Successfully seeded marketplace products!");
    return true;
  } catch (error) {
    console.error("Error seeding marketplace products:", error);
    return false;
  }
};

// Function to seed the user's order history (for demo purposes)
export const seedOrderHistory = async (userId: string) => {
  try {
    console.log("Starting to seed order history...");
    
    // Check if userId is provided
    if (!userId) {
      console.error("No user ID provided for order history seeding");
      return false;
    }
    
    // Using Supabase to add orders
    for (let i = 0; i < demoOrders.length; i++) {
      const order = demoOrders[i];
      
      // Insert the order
      const { error: orderError } = await supabase
        .from('orders')
        .insert({
          id: order.id,
          user_id: userId,
          status: order.status,
          subtotal: order.subtotal,
          eco_points_used: order.ecoPointsUsed,
          payment_method: order.paymentMethod,
          shipping_address: order.shippingAddress,
          created_at: order.createdAt,
          updated_at: order.updatedAt
        });
      
      if (orderError) throw orderError;
      
      // Insert each order item
      for (const item of order.items) {
        const { error: itemError } = await supabase
          .from('order_items')
          .insert({
            id: uuidv4(),
            order_id: order.id,
            product_id: item.id,
            name: item.name,
            price: item.price,
            eco_points_price: item.ecoPointsPrice,
            quantity: item.quantity,
            image: item.image
          });
        
        if (itemError) throw itemError;
      }
    }
    
    console.log("Successfully seeded order history!");
    return true;
  } catch (error) {
    console.error("Error seeding order history:", error);
    return false;
  }
};

// Main function to seed all demo data
export const seedAllDemoData = async (userId?: string) => {
  console.log("Starting database seeding process...");
  
  await seedCommunityPosts();
  await seedMarketplaceProducts();
  
  if (userId) {
    await seedOrderHistory(userId);
  }
  
  console.log("Database seeding completed!");
};