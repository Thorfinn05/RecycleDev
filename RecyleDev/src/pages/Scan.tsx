import React, { useState, useEffect, useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, Trash2, FileQuestion, Info, Check, X, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { identifyPlastic, GeminiResponse } from '@/services/geminiService';
import { useUser } from '@/contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

const plasticTypes = {
  'PET': {
    fullName: 'Polyethylene Terephthalate',
    common: 'Water bottles, soda bottles',
    recyclable: true,
    color: 'bg-blue-500'
  },
  'HDPE': {
    fullName: 'High-Density Polyethylene',
    common: 'Milk jugs, shampoo bottles',
    recyclable: true,
    color: 'bg-red-500'
  },
  'PVC': {
    fullName: 'Polyvinyl Chloride',
    common: 'Pipes, vinyl records, credit cards',
    recyclable: false,
    color: 'bg-gray-500'
  },
  'LDPE': {
    fullName: 'Low-Density Polyethylene',
    common: 'Plastic bags, squeeze bottles',
    recyclable: true,
    color: 'bg-green-500'
  },
  'PP': {
    fullName: 'Polypropylene',
    common: 'Yogurt containers, bottle caps',
    recyclable: true,
    color: 'bg-purple-500'
  },
  'PS': {
    fullName: 'Polystyrene',
    common: 'Styrofoam, disposable cutlery',
    recyclable: false,
    color: 'bg-yellow-500'
  },
  'Other': {
    fullName: 'Other Plastics',
    common: 'Various applications',
    recyclable: false,
    color: 'bg-orange-500'
  }
};

const Scan = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [scanning, setScanning] = useState<boolean>(false);
  const [result, setResult] = useState<GeminiResponse | null>(null);
  const [isUsingCamera, setIsUsingCamera] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('upload');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { user, loading, addRecyclingItem, userData, refreshUserData } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    // When camera tab is selected, initialize camera if available
    if (activeTab === 'camera') {
      initCamera();
    } else {
      stopCamera();
    }
    
    return () => {
      stopCamera();
    };
  }, [activeTab]);

  const initCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
          title: "Camera not supported",
          description: "Your browser doesn't support camera access",
          variant: "destructive",
        });
        return;
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsUsingCamera(true);
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast({
        title: "Camera access failed",
        description: "Could not access your camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsUsingCamera(false);
    }
  };

  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Make sure video is playing before capturing
    if (video.readyState !== 4) {
      toast({
        title: "Camera not ready",
        description: "Please wait for camera to initialize fully",
        variant: "destructive",
      });
      return;
    }
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Draw the video frame to the canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert canvas to data URL and set as selected image
    try {
      const imageData = canvas.toDataURL('image/jpeg');
      setSelectedImage(imageData);
      setResult(null);
      
      // Switch back to upload tab to display the captured image
      setActiveTab('upload');
      stopCamera();
    } catch (error) {
      console.error("Error capturing image:", error);
      toast({
        title: "Capture failed",
        description: "Failed to capture image from camera",
        variant: "destructive",
      });
    }
  };

  // Fix for file browsing
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }
    
    setResult(null);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setSelectedImage(event.target.result as string);
      }
    };
    reader.onerror = () => {
      toast({
        title: "Error",
        description: "Failed to read the image file",
        variant: "destructive",
      });
    };
    reader.readAsDataURL(file);
  };

  // Trigger file input click
  const openFileBrowser = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setResult(null);
      
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file",
        variant: "destructive",
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const clearImage = () => {
    setSelectedImage(null);
    setResult(null);
  };

  const scanImage = async () => {
    if (!selectedImage) return;
    
    setScanning(true);
    
    try {
      const scanResult = await identifyPlastic(selectedImage);
      
      setResult(scanResult);
      
      toast({
        title: "Scan Complete",
        description: `Identified as ${scanResult.plasticType} plastic`,
      });
    } catch (error: any) {
      console.error("Error scanning image:", error);
      toast({
        title: "Scan Failed",
        description: error.message || "Failed to analyze the image",
        variant: "destructive",
      });
    } finally {
      setScanning(false);
    }
  };

  // Updated saveToHistory function to use Supabase
  const saveToHistory = async () => {
    if (!result || !selectedImage || !user) {
      toast({
        title: "Error",
        description: "Unable to save scan to history",
        variant: "destructive",
      });
      return;
    }
    
    setUploading(true);
    
    try {
      const timestamp = new Date().getTime();
      const filePath = `${user.uid}/${timestamp}.jpg`;
      
      // Convert data URL to blob
      const base64Data = selectedImage.split(',')[1];
      const blob = await fetch(`data:image/jpeg;base64,${base64Data}`).then(res => res.blob());
      
      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('scans')
        .upload(filePath, blob, {
          contentType: 'image/jpeg',
          cacheControl: '3600'
        });
        
      if (error) throw error;
      
      // Get the public URL
      const { data: urlData } = supabase.storage
        .from('scans')
        .getPublicUrl(filePath);
      
      const downloadURL = urlData.publicUrl;
      
      // Add to recycling history in Supabase
      const { error: insertError } = await supabase
        .from('recycling_history')
        .insert({
          id: uuidv4(),
          user_id: user.uid,
          plastic_type: result.plasticType,
          recyclable: result.recyclable,
          image_url: downloadURL,
          date: new Date().toISOString()
        });
        
      if (insertError) throw insertError;
      
      // Update user stats
      let pointsEarned = 10;
      let co2Saved = 1;
      
      if (result.plasticType === "PET") {
        pointsEarned = 15;
        co2Saved = 1.2;
      } else if (result.plasticType === "HDPE") {
        pointsEarned = 20;
        co2Saved = 1.5;
      }
      
      // Get current user data
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('totalItemsRecycled, ecoPoints, co2Saved, weeklyItems, badges, availableCoupons')
        .eq('id', user.uid)
        .single();
        
      if (userError && userError.code !== 'PGRST116') throw userError;
      
      const totalItemsRecycled = (userData?.totalItemsRecycled || 0) + 1;
      const ecoPoints = (userData?.ecoPoints || 0) + pointsEarned;
      const totalCo2Saved = (userData?.co2Saved || 0) + co2Saved;
      const weeklyItems = (userData?.weeklyItems || 0) + 1;
      
      // Update user data
      const { error: updateError } = await supabase
        .from('users')
        .upsert({
          id: user.uid,
          totalItemsRecycled,
          ecoPoints,
          co2Saved: totalCo2Saved,
          weeklyItems
        });
        
      if (updateError) throw updateError;
      
      // Check for badge achievements
      if (userData?.badges) {
        const badges = userData.badges;
        let badgeEarned = false;
        let availableCoupons = userData.availableCoupons || 0;
        
        if (!badges[0].earned && totalItemsRecycled >= 10) {
          badges[0].earned = true;
          badgeEarned = true;
          availableCoupons += 1;
          toast({
            title: "Badge Earned: Recycling Rookie!",
            description: "You've recycled 10 items. Keep up the good work!",
          });
        }
        
        if (!badges[2].earned && totalItemsRecycled >= 20) {
          badges[2].earned = true;
          badgeEarned = true;
          availableCoupons += 1;
          toast({
            title: "Badge Earned: Plastic Pro!",
            description: "You've correctly identified 20 plastic types!",
          });
        }
        
        if (!badges[3].earned && totalCo2Saved >= 10) {
          badges[3].earned = true;
          badgeEarned = true;
          availableCoupons += 1;
          toast({
            title: "Badge Earned: Earth Defender!",
            description: "You've prevented 10kg of CO2 emissions!",
          });
        }
        
        if (badgeEarned) {
          await supabase
            .from('users')
            .update({
              badges,
              availableCoupons
            })
            .eq('id', user.uid);
        }
      }
      
      // Refresh user data
      await refreshUserData();
      
      toast({
        title: "Saved to History",
        description: `You earned ${pointsEarned} eco-points and saved ${co2Saved}kg of CO2!`,
      });
      
      // Reset the scan after successful save
      setSelectedImage(null);
      setResult(null);
    } catch (error) {
      console.error("Error saving to history:", error);
      toast({
        title: "Error",
        description: "Failed to save this item to your history",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const plasticInfo = result ? plasticTypes[result.plasticType as keyof typeof plasticTypes] : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-eco-green" />
        <p className="ml-2">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background animate-fade-in">
      <div className="eco-container py-8">
        <h1 className="text-3xl font-bold mb-6">Plastic Scanner</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Scan Your Plastic</CardTitle>
                <CardDescription>
                  Upload an image of a plastic item to identify its type and recyclability
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} defaultValue="upload">
                  <TabsList className="mb-6">
                    <TabsTrigger value="upload" className="flex items-center">
                      <Upload className="h-4 w-4 mr-2" /> Upload
                    </TabsTrigger>
                    <TabsTrigger value="camera" className="flex items-center">
                      <Camera className="h-4 w-4 mr-2" /> Camera
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="upload">
                    <div 
                      className={`border-2 border-dashed rounded-lg p-8 text-center ${selectedImage ? 'border-eco-green' : 'border-gray-300 hover:border-eco-green-light'} transition-all`}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                    >
                      {selectedImage ? (
                        <div className="relative">
                          <img 
                            src={selectedImage} 
                            alt="Selected plastic" 
                            className="max-h-96 mx-auto rounded-lg" 
                          />
                          <Button 
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2"
                            onClick={clearImage}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="py-10">
                          <div className="flex justify-center mb-4">
                            <ImageIcon className="h-12 w-12 text-gray-400" />
                          </div>
                          <p className="text-gray-500 mb-4">Drag and drop an image here, or click to browse</p>
                          
                          {/* Fixed file input for browsing */}
                          <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden" 
                            id="file-upload"
                          />
                          
                          <Button 
                            variant="outline" 
                            className="border-eco-green text-eco-green hover:bg-eco-green/10"
                            onClick={openFileBrowser}
                          >
                            Browse Files
                          </Button>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="camera">
                    <div className="text-center border-2 border-dashed rounded-lg p-4">
                      {isUsingCamera ? (
                        <div className="space-y-4">
                          <div className="relative max-w-md mx-auto">
                            <video 
                              ref={videoRef} 
                              autoPlay 
                              playsInline
                              muted
                              className="w-full rounded-lg border"
                            />
                          </div>
                          <Button 
                            className="bg-eco-green hover:bg-eco-green-dark"
                            onClick={captureImage}
                          >
                            <Camera className="h-4 w-4 mr-2" /> Capture Photo
                          </Button>
                          <canvas ref={canvasRef} className="hidden" />
                        </div>
                      ) : (
                        <div className="py-8">
                          <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500 mb-4">Click below to access your device's camera</p>
                          <Button 
                            variant="outline" 
                            className="border-eco-green text-eco-green hover:bg-eco-green/10"
                            onClick={initCamera}
                          >
                            <Camera className="h-4 w-4 mr-2" /> Start Camera
                          </Button>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button
                  onClick={scanImage}
                  disabled={!selectedImage || scanning}
                  className="bg-eco-green hover:bg-eco-green-dark"
                >
                  {scanning ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Scanning...
                    </>
                  ) : 'Scan Image'}
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div>
            {result ? (
              <Card className="animate-fade-in">
                <div className={`${plasticInfo?.color} h-2 rounded-t-lg`}></div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Scan Results</span>
                    {result.recyclable ? (
                      <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full flex items-center">
                        <Check className="h-3 w-3 mr-1" /> Recyclable
                      </span>
                    ) : (
                      <span className="text-sm bg-red-100 text-red-800 px-2 py-1 rounded-full flex items-center">
                        <X className="h-3 w-3 mr-1" /> Not Recyclable
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Here's what we found about your plastic item
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Plastic Type</h3>
                    <p className="text-lg font-medium">{result.plasticType}</p>
                    <p className="text-sm text-gray-600">{plasticInfo?.fullName}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Common Uses</h3>
                    <p className="text-sm">{plasticInfo?.common}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Reuse Ideas</h3>
                    <p className="text-sm">{result.reuse}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Environmental Impact</h3>
                    <p className="text-sm">{result.impact}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button 
                    variant="outline"
                    className="text-gray-600"
                    onClick={() => setResult(null)}
                  >
                    <FileQuestion className="h-4 w-4 mr-2" /> Scan Another
                  </Button>
                  <Button
                    onClick={saveToHistory}
                    disabled={uploading}
                    className="bg-eco-green hover:bg-eco-green-dark"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4 mr-2" /> Save to History
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Info className="h-5 w-5 mr-2 text-eco-blue" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-eco-green/10 p-2 rounded-full mr-3">
                      <span className="text-eco-green font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Upload an Image</h3>
                      <p className="text-sm text-gray-600">Take a clear photo of your plastic item or upload from your gallery</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-eco-green/10 p-2 rounded-full mr-3">
                      <span className="text-eco-green font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-medium">AI Analysis</h3>
                      <p className="text-sm text-gray-600">Our AI model analyzes the image to identify the plastic type</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-eco-green/10 p-2 rounded-full mr-3">
                      <span className="text-eco-green font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Get Results</h3>
                      <p className="text-sm text-gray-600">View detailed information about recyclability, reuse options, and environmental impact</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-eco-green/10 p-2 rounded-full mr-3">
                      <span className="text-eco-green font-bold">4</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Track Your Impact</h3>
                      <p className="text-sm text-gray-600">Save scanned items to your recycling history and earn eco-points</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scan;