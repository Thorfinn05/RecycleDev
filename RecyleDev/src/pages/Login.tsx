
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recycle, Mail, Key, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useUser } from '../contexts/UserContext';

const Login = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, loading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Login Successful",
        description: "Welcome back to RecycleMate!",
      });
      navigate('/dashboard');
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      console.error(err);
      
      if ((error as { code?: string }).code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized for authentication. Please run the application on localhost or add this domain to your Firebase Authentication authorized domains list.');
        toast({
          title: "Domain Error",
          description: "Please access this app via localhost or an authorized domain (localhost:5173, localhost:3000, recycledev-61edf.firebaseapp.com, or recycledev-61edf.web.app)",
          variant: "destructive",
        });
      } else {
        setError((err as { message?: string }).message || 'Failed to sign in');
        toast({
          title: "Authentication Error",
          description: (err as { message?: string }).message || 'Failed to sign in',
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({
        title: "Login Successful",
        description: "Welcome to RecycleMate!",
      });
      navigate('/dashboard');
    } catch (err: unknown) {
      console.error(err);
      
      if ((err as { code?: string }).code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized for Google authentication. Please run the application locally using localhost (e.g., npm run dev or yarn dev) or access it via an authorized domain.');
        toast({
          title: "Domain Error",
          description: "Please access this app via localhost or an authorized domain (localhost:5173, localhost:3000, recycledev-61edf.firebaseapp.com, or recycledev-61edf.web.app)",
          variant: "destructive",
        });
      } else {
        setError((err as { message?: string }).message || 'Failed to sign in with Google');
        toast({
          title: "Authentication Error",
          description: (err as { message?: string }).message || 'Failed to sign in with Google',
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-eco-green-light/10 to-eco-blue-light/5">
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md shadow-xl animate-fade-in">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-2">
              <Recycle className="h-12 w-12 text-eco-green" />
            </div>
            <CardTitle className="text-2xl font-bold">Welcome to RecycleMate</CardTitle>
            <CardDescription>
              Sign in to your account to continue your recycling journey
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm flex items-center">
                <AlertCircle className="h-4 w-4 mr-2" />
                {error}
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="email" 
                    placeholder="name@example.com" 
                    type="email" 
                    className="pl-10"
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link to="#" className="text-sm text-eco-blue hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Key className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="password" 
                    type="password" 
                    className="pl-10" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-eco-green hover:bg-eco-green-dark"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : (
                  <>
                    Sign In <ArrowRight size={16} className="ml-2" />
                  </>
                )}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or continue with</span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              type="button" 
              className="w-full" 
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <img 
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
                alt="Google" 
                className="mr-2 h-4 w-4" 
              />
              Google
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="#" className="text-eco-green hover:underline font-medium">
                Sign up
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;