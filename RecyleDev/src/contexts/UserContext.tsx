
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  Timestamp, 
  increment,
  orderBy,
  limit,
  addDoc,
  onSnapshot
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

export interface UserRecyclingData {
  totalItemsRecycled: number;
  ecoPoints: number;
  availableCoupons: number;
  co2Saved: number;
  weeklyItems: number;
  weeklyGoal: number;
  badges: {
    id: string;
    name: string;
    description: string;
    icon: string;
    earned: boolean;
  }[];
  recyclingHistory: {
    id: string;
    date: Timestamp;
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
  
  // Set up real-time listeners when the user changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(true);
      
      if (currentUser) {
        try {
          // Check if user document exists
          const userDocRef = doc(db, "users", currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          
          if (!userDocSnap.exists()) {
            // Create new user profile if it doesn't exist
            await setDoc(userDocRef, defaultUserData);
            toast({
              title: "Welcome to RecycleMate!",
              description: "Your profile has been created. Start recycling to earn points!",
            });
          }
          
          // Set up real-time listener for user data
          const userListener = onSnapshot(userDocRef, (doc) => {
            if (doc.exists()) {
              const data = doc.data() as Omit<UserRecyclingData, 'recyclingHistory'>;
              
              // Set up real-time listener for recycling history
              const historyRef = collection(db, "users", currentUser.uid, "recyclingHistory");
              const historyQuery = query(historyRef, orderBy("date", "desc"), limit(50));
              
              const historyListener = onSnapshot(historyQuery, (snapshot) => {
                const recyclingHistory = snapshot.docs.map(doc => ({
                  id: doc.id,
                  ...doc.data()
                })) as UserRecyclingData["recyclingHistory"];
                
                setUserData({
                  ...data,
                  recyclingHistory: recyclingHistory
                });
                
                setLoading(false);
              }, (error) => {
                console.error("Error listening to history:", error);
                toast({
                  title: "Error",
                  description: "Failed to load your recycling history",
                  variant: "destructive",
                });
                setLoading(false);
              });
              
              return () => historyListener();
            } else {
              setLoading(false);
            }
          }, (error) => {
            console.error("Error listening to user data:", error);
            toast({
              title: "Error",
              description: "Failed to load your profile data",
              variant: "destructive",
            });
            setLoading(false);
          });
          
          return () => userListener();
        } catch (error) {
          console.error("Error setting up data listeners:", error);
          toast({
            title: "Error",
            description: "Failed to load your recycling data",
            variant: "destructive",
          });
          setLoading(false);
        }
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [toast]);

  const refreshUserData = async (userId = user?.uid) => {
    if (!userId) return;

    try {
      const userDocRef = doc(db, "users", userId);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        // User exists, get data
        const data = userDocSnap.data() as Omit<UserRecyclingData, 'recyclingHistory'>;
        
        // Get recycling history with order by date
        const historyRef = collection(db, "users", userId, "recyclingHistory");
        const historyQuery = query(historyRef, orderBy("date", "desc"), limit(50));
        const historySnapshot = await getDocs(historyQuery);
        
        const recyclingHistory = historySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as UserRecyclingData["recyclingHistory"];
        
        setUserData({
          ...data,
          recyclingHistory: recyclingHistory
        });
      } else {
        // New user, create profile
        await setDoc(userDocRef, defaultUserData);
        setUserData(defaultUserData);
        
        toast({
          title: "Welcome to RecycleMate!",
          description: "Your profile has been created. Start recycling to earn points!",
        });
      }
    } catch (error) {
      console.error("Error refreshing user data:", error);
      throw error;
    }
  };

  const addRecyclingItem = async (plasticType: string, recyclable: boolean, imageUrl: string) => {
    if (!user) return;
    
    try {
      // Create history item
      const historyRef = collection(db, "users", user.uid, "recyclingHistory");
      
      const newItem = {
        date: Timestamp.now(),
        plasticType,
        recyclable,
        imageUrl
      };
      
      // Add to collection with auto-generated ID
      const newDocRef = await addDoc(historyRef, newItem);
      
      // Update user stats
      const userRef = doc(db, "users", user.uid);
      
      // Calculate points and CO2 based on plastic type
      let pointsEarned = 10;
      let co2Saved = 1;
      
      if (plasticType === "PET") {
        pointsEarned = 15;
        co2Saved = 1.2;
      } else if (plasticType === "HDPE") {
        pointsEarned = 20;
        co2Saved = 1.5;
      }
      
      await updateDoc(userRef, {
        totalItemsRecycled: increment(1),
        ecoPoints: increment(pointsEarned),
        co2Saved: increment(co2Saved),
        weeklyItems: increment(1)
      });
      
      // Check and update badges
      if (userData) {
        const updatedBadges = [...userData.badges];
        
        // Check recycling rookie badge
        if (!updatedBadges[0].earned && userData.totalItemsRecycled + 1 >= 10) {
          updatedBadges[0].earned = true;
          await updateDoc(userRef, {
            'badges.0.earned': true,
            availableCoupons: increment(1)
          });
          
          toast({
            title: "Badge Earned: Recycling Rookie!",
            description: "You've recycled 10 items. Keep up the good work!",
          });
        }
        
        // Check plastic pro badge
        if (!updatedBadges[2].earned && userData.totalItemsRecycled + 1 >= 20) {
          updatedBadges[2].earned = true;
          await updateDoc(userRef, {
            'badges.2.earned': true,
            availableCoupons: increment(1)
          });
          
          toast({
            title: "Badge Earned: Plastic Pro!",
            description: "You've correctly identified 20 plastic types!",
          });
        }
        
        // Check earth defender badge
        if (!updatedBadges[3].earned && userData.co2Saved + co2Saved >= 10) {
          updatedBadges[3].earned = true;
          await updateDoc(userRef, {
            'badges.3.earned': true,
            availableCoupons: increment(1)
          });
          
          toast({
            title: "Badge Earned: Earth Defender!",
            description: "You've prevented 10kg of CO2 emissions!",
          });
        }
      }
      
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