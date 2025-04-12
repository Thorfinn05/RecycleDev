
import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Mail, Globe, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 mt-auto py-8 border-t border-gray-200 dark:border-gray-800">
      <div className="eco-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <Recycle className="h-8 w-8 text-eco-green" />
              <span className="ml-2 text-xl font-bold text-eco-green-dark dark:text-eco-green-light">
                RecycleMate
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
              Empower your recycling journey with AI-powered plastic detection, community engagement, 
              and sustainable marketplace solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-eco-green-dark dark:hover:text-eco-green-light">
                <Mail size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-eco-green-dark dark:hover:text-eco-green-light">
                <Globe size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-eco-green-dark dark:hover:text-eco-green-light">
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {['Home', 'Scan', 'Community', 'Marketplace', 'Profile'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-600 dark:text-gray-400 hover:text-eco-green-dark dark:hover:text-eco-green-light"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              {['About Us', 'Education', 'Blog', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-600 dark:text-gray-400 hover:text-eco-green-dark dark:hover:text-eco-green-light"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
            &copy; {new Date().getFullYear()} RecycleMate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
