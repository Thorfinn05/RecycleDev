
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Recycle, Camera, Users, ShoppingBag, User, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/contexts/UserContext';
import { useCart } from '@/components/cart/CartContext';
import CartDrawer from '@/components/cart/CartDrawer';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const { totalItems } = useCart();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: <Recycle size={20} /> },
    { name: 'Scan', path: '/scan', icon: <Camera size={20} /> },
    { name: 'Community', path: '/community', icon: <Users size={20} /> },
    { name: 'Marketplace', path: '/marketplace', icon: <ShoppingBag size={20} /> },
  ];

  const handleProfileClick = () => {
    navigate('/profile');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm dark:bg-gray-900">
      <div className="eco-container">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Recycle className="h-8 w-8 text-eco-green" />
              <span className="ml-2 text-xl font-bold text-eco-green-dark">RecycleMate</span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-eco-green-light text-white'
                      : 'text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark'
                  }`}
                >
                  <span className="mr-2">{link.icon}</span>
                  {link.name}
                </Link>
              ))}
              
              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors relative text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark`}
              >
                <ShoppingCart size={20} className="mr-2" />
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-eco-green text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                    {totalItems}
                  </span>
                )}
              </button>
              
              {/* Profile button */}
              <button
                onClick={handleProfileClick}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/profile')
                    ? 'bg-eco-green-light text-white'
                    : 'text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark'
                }`}
              >
                {user ? (
                  <Avatar className="h-8 w-8 mr-2">
                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                    <AvatarFallback className="bg-eco-green-light text-white">
                      {user.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'U'}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <span className="mr-2"><User size={20} /></span>
                )}
                Profile
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-fade-in">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-eco-green-light text-white'
                    : 'text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mr-3">{link.icon}</span>
                {link.name}
              </Link>
            ))}
            
            {/* Shopping Cart Button for mobile */}
            <button
              onClick={() => {
                setIsCartOpen(true);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center px-3 py-2 rounded-md text-base font-medium w-full text-left relative text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark`}
            >
              <ShoppingCart size={20} className="mr-3" />
              Cart
              {totalItems > 0 && (
                <span className="absolute top-2 left-8 bg-eco-green text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                  {totalItems}
                </span>
              )}
            </button>
            
            {/* Profile button for mobile */}
            <button
              onClick={handleProfileClick}
              className={`flex items-center px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                isActive('/profile')
                  ? 'bg-eco-green-light text-white'
                  : 'text-gray-600 hover:bg-eco-green-light/10 hover:text-eco-green-dark'
              }`}
            >
              {user ? (
                <Avatar className="h-8 w-8 mr-3">
                  <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                  <AvatarFallback className="bg-eco-green-light text-white">
                    {user.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'U'}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <span className="mr-3"><User size={20} /></span>
              )}
              Profile
            </button>
          </div>
        </div>
      )}
      
      {/* Cart Drawer */}
      <CartDrawer open={isCartOpen} onOpenChange={setIsCartOpen} />
    </nav>
  );
};

export default Navbar;