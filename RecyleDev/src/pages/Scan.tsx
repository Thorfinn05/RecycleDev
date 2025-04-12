
import React, { useState } from 'react';
import { Upload, Camera, Image, Trash2, FileQuestion, Info, Check, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ScanResult {
  type: string;
  recyclable: boolean;
  reuse: string;
  impact: string;
}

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

const mockScanResult: ScanResult = {
  type: "PET",
  recyclable: true,
  reuse: "Can be reused for water storage or cut into planters",
  impact: "Takes up to 450 years to decompose in landfills"
};

const Scan = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [scanning, setScanning] = useState<boolean>(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Reset any previous results
      setResult(null);
      
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      // Reset any previous results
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

  const scanImage = () => {
    if (!selectedImage) return;
    
    setScanning(true);
    
    // Simulate API call delay (would be replaced with actual API call)
    setTimeout(() => {
      setResult(mockScanResult);
      setScanning(false);
      
      toast({
        title: "Scan Complete",
        description: `Identified as ${mockScanResult.type} plastic`,
      });
    }, 2000);
  };

  const saveToHistory = () => {
    if (!result) return;
    
    // This would be replaced with actual save to Firebase
    toast({
      title: "Saved to History",
      description: "This item has been added to your recycling history",
    });
  };

  // Get the info for the identified plastic type
  const plasticInfo = result ? plasticTypes[result.type as keyof typeof plasticTypes] : null;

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
                <Tabs defaultValue="upload">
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
                            <Image className="h-12 w-12 text-gray-400" />
                          </div>
                          <p className="text-gray-500 mb-4">Drag and drop an image here, or click to browse</p>
                          <label className="inline-block">
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden" 
                            />
                            <Button 
                              variant="outline" 
                              className="border-eco-green text-eco-green hover:bg-eco-green/10"
                            >
                              Browse Files
                            </Button>
                          </label>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="camera">
                    <div className="text-center py-12 border-2 border-dashed rounded-lg">
                      <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">This feature would access your device's camera</p>
                      <Button 
                        variant="outline" 
                        className="border-eco-green text-eco-green hover:bg-eco-green/10"
                        onClick={() => toast({
                          title: "Camera Feature",
                          description: "The camera feature would be implemented with device access",
                        })}
                      >
                        <Camera className="h-4 w-4 mr-2" /> Take Photo
                      </Button>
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
                  {scanning ? 'Scanning...' : 'Scan Image'}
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
                    <p className="text-lg font-medium">{result.type}</p>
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
                    className="bg-eco-green hover:bg-eco-green-dark"
                  >
                    <Check className="h-4 w-4 mr-2" /> Save to History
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
