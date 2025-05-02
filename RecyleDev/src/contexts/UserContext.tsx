
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { supabase } from '@/lib/supabase';
import { 
  getUserData, 
  createUserProfile, 
  updateUserProfile, 
  getUserRecyclingHistory, 
  addRecyclingItem as addRecyclingHistoryItem,
  updateUserEcoPoints,
  ensureUserExists
} from '@/lib/supabaseUtils';
import { useToast } from '@/hooks/use-toast';

export interface UserRecyclingData {
  totalItemsRecycled: number;
  ecoPoints: number;
  availableCoupons: number;
  co2Saved: number;
  weeklyItems: number;
  weeklyGoal: number;
  displayName?: string;
  email?: string;
  photoURL?: string;
  notifications?: boolean;
  darkMode?: boolean;
  badges: {
    id: string;
    name: string;
    description: string;
    icon: string;
    earned: boolean;
  }[];
  recyclingHistory: {
    id: string;
    date: string | Date;
    plasticType: string;
    recyclable: boolean;
    imageUrl: string;
  }[];
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  userData: UserRecyclingData | null;
  refreshUserData: () => Promise<void>;
  addRecyclingItem: (plasticType: string, recyclable: boolean, imageUrl: string) => Promise<void>;
}

const defaultUserData: UserRecyclingData = {
  totalItemsRecycled: 0,
  ecoPoints: 0,
  availableCoupons: 0,
  co2Saved: 0,
  weeklyItems: 0,
  weeklyGoal: 10,
  badges: [
    { id: '1', name: 'Recycling Rookie', description: 'Recycled your first 10 items', icon: '🌱', earned: false },
    { id: '2', name: 'Community Contributor', description: 'Made 5 posts in the community', icon: '👥', earned: false },
    { id: '3', name: 'Plastic Pro', description: 'Correctly identified 20 plastic types', icon: '🔍', earned: false },
    { id: '4', name: 'Earth Defender', description: 'Prevented 10kg of CO2 emissions', icon: '🌍', earned: false },
    { id: '5', name: 'Marketplace Maven', description: 'Made your first marketplace transaction', icon: '🛒', earned: false },
    { id: '6', name: 'Eco Educator', description: 'Completed all learning modules', icon: '📚', earned: false },
  ],
  recyclingHistory: []
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<UserRecyclingData | null>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(true);
      
      if (currentUser) {
        try {
          // Ensure the user exists in Supabase when they log in with Firebase
          await ensureUserExists(currentUser.uid, {
            displayName: currentUser.displayName,
            email: currentUser.email,
            photoURL: currentUser.photoURL
          });
          
          await refreshUserData(currentUser.uid);
        } catch (error) {
          console.error("Error loading user data:", error);
          toast({
            title: "Error",
            description: "Failed to load your recycling data",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    
    // Set up real-time listeners for user data changes
    const userSubscription = supabase
      .channel('user-changes')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'users',
        filter: `id=eq.${user.uid}`
      }, () => {
        refreshUserData(user.uid);
      })
      .subscribe();
    
    const historySubscription = supabase
      .channel('recycling-history-changes')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'recycling_history',
        filter: `user_id=eq.${user.uid}`
      }, () => {
        refreshUserData(user.uid);
      })
      .subscribe();
    
    return () => {
      supabase.removeChannel(userSubscription);
      supabase.removeChannel(historySubscription);
    };
  }, [user]);

  const refreshUserData = async (userId = user?.uid) => {
    if (!userId) return;

    try {
      // Ensure the user exists in Supabase
      await ensureUserExists(userId, {
        displayName: user?.displayName,
        email: user?.email,
        photoURL: user?.photoURL
      });
      
      let userProfileData;
      
      try {
        userProfileData = await getUserData(userId);
        
        if (!userProfileData) {
          // If user doesn't exist, create a new profile
          await createUserProfile(userId, {
            displayName: user?.displayName,
            email: user?.email,
            photoURL: user?.photoURL,
            ...defaultUserData
          });
          userProfileData = await getUserData(userId);
        }
      } catch (error) {
        console.error("Error fetching user data, creating profile:", error);
        await createUserProfile(userId, {
          displayName: user?.displayName,
          email: user?.email,
          photoURL: user?.photoURL,
          ...defaultUserData
        });
        userProfileData = defaultUserData;
      }
      
      const recyclingHistory = await getUserRecyclingHistory(userId);
      
      setUserData({
        ...userProfileData,
        recyclingHistory: recyclingHistory.map(item => ({
          id: item.id,
          date: item.date,
          plasticType: item.plastic_type,
          recyclable: item.recyclable,
          imageUrl: item.image_url
        }))
      });
      
    } catch (error) {
      console.error("Error refreshing user data:", error);
      throw error;
    }
  };

  const addRecyclingItem = async (plasticType: string, recyclable: boolean, imageUrl: string) => {
    if (!user) return;
    
    try {
      // Ensure user exists in Supabase first
      await ensureUserExists(user.uid, {
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL
      });
      
      await addRecyclingHistoryItem(user.uid, {
        plastic_type: plasticType,
        recyclable,
        image_url: imageUrl
      });
      
      let pointsEarned = 10;
      let co2Saved = 1;
      
      if (plasticType === "PET") {
        pointsEarned = 15;
        co2Saved = 1.2;
      } else if (plasticType === "HDPE") {
        pointsEarned = 20;
        co2Saved = 1.5;
      }
      
      const updates = {
        totalItemsRecycled: (userData?.totalItemsRecycled || 0) + 1,
        ecoPoints: (userData?.ecoPoints || 0) + pointsEarned,
        co2Saved: (userData?.co2Saved || 0) + co2Saved,
        weeklyItems: (userData?.weeklyItems || 0) + 1
      };
      
      await updateUserProfile(user.uid, updates);
      
      if (userData) {
        const updatedBadges = [...userData.badges];
        
        if (!updatedBadges[0].earned && updates.totalItemsRecycled >= 10) {
          updatedBadges[0].earned = true;
          await updateUserProfile(user.uid, {
            badges: updatedBadges,
            availableCoupons: (userData.availableCoupons || 0) + 1
          });
          
          toast({
            title: "Badge Earned: Recycling Rookie!",
            description: "You've recycled 10 items. Keep up the good work!",
          });
        }
        
        if (!updatedBadges[2].earned && updates.totalItemsRecycled >= 20) {
          updatedBadges[2].earned = true;
          await updateUserProfile(user.uid, {
            badges: updatedBadges,
            availableCoupons: (userData.availableCoupons || 0) + 1
          });
          
          toast({
            title: "Badge Earned: Plastic Pro!",
            description: "You've correctly identified 20 plastic types!",
          });
        }
        
        if (!updatedBadges[3].earned && updates.co2Saved >= 10) {
          updatedBadges[3].earned = true;
          await updateUserProfile(user.uid, {
            badges: updatedBadges,
            availableCoupons: (userData.availableCoupons || 0) + 1
          });
          
          toast({
            title: "Badge Earned: Earth Defender!",
            description: "You've prevented 10kg of CO2 emissions!",
          });
        }
      }
      
      await refreshUserData(user.uid);
      
      toast({
        title: "Recycling Recorded!",
        description: `You earned ${pointsEarned} eco-points and saved ${co2Saved}kg of CO2!`,
      });
    } catch (error) {
      console.error("Error adding recycling item:", error);
      toast({
        title: "Error",
        description: "Failed to record your recycling activity",
        variant: "destructive",
      });
    }
  };

  return (
    <UserContext.Provider value={{ 
      user, 
      loading, 
      userData, 
      refreshUserData: () => refreshUserData(),
      addRecyclingItem 
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};