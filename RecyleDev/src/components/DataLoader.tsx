
import React, { useEffect, useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { seedAllDemoData } from '@/utils/seedDatabase';
import { Database, RefreshCw } from 'lucide-react';

/**
 * Component for initializing demo data on first login
 * Will show a loading dialog when seeding the database
 */
const DataLoader: React.FC = () => {
  const { user, loading } = useUser();
  const [isSeeding, setIsSeeding] = useState(false);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    // Check if the user is logged in and not already loading
    if (user && !loading && !isSeeding) {
      const initializeData = async () => {
        // Check local storage to see if we've already seeded for this user
        const seedComplete = localStorage.getItem(`seed_complete_${user.uid}`);
        
        if (!seedComplete) {
          console.log("First login detected, seeding database with demo data...");
          setIsSeeding(true);
          
          // Simulate progress
          const interval = setInterval(() => {
            setProgress(prev => {
              const newProgress = prev + 5;
              if (newProgress >= 100) {
                clearInterval(interval);
                return 100;
              }
              return newProgress;
            });
          }, 300);
          
          try {
            // Seed all demo data
            await seedAllDemoData(user.uid);
            
            // Mark as complete in local storage
            localStorage.setItem(`seed_complete_${user.uid}`, 'true');
            
            // Set progress to 100% when done
            setProgress(100);
            
            // Close the dialog after a delay
            setTimeout(() => {
              setIsSeeding(false);
            }, 1000);
          } catch (error) {
            console.error("Error seeding database:", error);
            setIsSeeding(false);
          }
        }
      };
      
      initializeData();
    }
  }, [user, loading]);
  
  return (
    <Dialog open={isSeeding} onOpenChange={setIsSeeding}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Database className="h-5 w-5 mr-2 text-eco-green" />
            Setting up your demo data
          </DialogTitle>
          <DialogDescription>
            We're creating sample posts, marketplace products, and order history for your demonstration experience.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-6">
          <Progress value={progress} className="h-2 mb-2" />
          <div className="flex items-center justify-center text-sm text-gray-500">
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            {progress < 100 ? 'Creating demo content...' : 'Setup complete!'}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DataLoader;