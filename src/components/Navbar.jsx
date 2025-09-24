import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { X, Home, Info, FolderOpen, BarChart3, Users, Mail, HelpCircle, BookOpen, Heart } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
  );

  const menuItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/about', label: 'About', icon: Info },
    { to: '/projects', label: 'Projects', icon: FolderOpen },
    { to: '/impact', label: 'Impact', icon: BarChart3 },
    { to: '/get-involved', label: 'Get Involved', icon: Users },
    { to: '/contact', label: 'Contact', icon: Mail },
    { to: '/faq', label: 'FAQ', icon: HelpCircle },
    { to: '/blog', label: 'Blog', icon: BookOpen, isSpecial: true },
  ];

  const closeMobileMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" onClick={closeMobileMenu}>
                <img src="/images/logo.png" alt="Mary Nyangweso Foundation Logo" className="h-12 w-auto" />
              </Link>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              {menuItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${
                    item.isSpecial
                      ? 'bg-gradient-to-r from-primary to-primary/90 text-white px-4 py-2 rounded-lg font-semibold hover:from-primary/90 hover:to-primary transition-all duration-300 transform hover:scale-105'
                      : 'text-gray-700 dark:text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                  } flex items-center`}
                >
                  <item.icon className="mr-2" size={16} />
                  {item.label}
                </Link>
              ))}
            </div>
            <button
              onClick={toggleTheme}
              className="ml-4 p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="mr-1 m-2 flex md:hidden gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200"
              aria-label="Toggle mobile menu"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen
          ? 'max-h-96 opacity-100 transform translate-y-0'
          : 'max-h-0 opacity-0 transform -translate-y-2 overflow-hidden'
      }`}>
        <div className="bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 shadow-xl border-t border-gray-200 dark:border-gray-600">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {/* Close Button */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Menu</h3>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-300 transition-all duration-200"
                aria-label="Close mobile menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMobileMenu}
                  className={`${
                    item.isSpecial
                      ? 'bg-gradient-to-r from-primary to-primary/90 text-white font-semibold'
                      : 'text-gray-700 dark:text-gray-300 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-700'
                  } flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 transform hover:scale-[1.02] hover:shadow-md`}
                >
                  <item.icon className="mr-3" size={18} />
                  {item.label}
                  {item.isSpecial && <Heart className="ml-auto" size={16} />}
                </Link>
              ))}
            </div>

            {/* Additional Mobile Actions */}
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
              <Link
                to="/donate"
                onClick={closeMobileMenu}
                className="bg-gradient-to-r from-secondary to-secondary/90 text-white w-full flex items-center justify-center px-4 py-3 rounded-lg font-semibold hover:from-secondary/90 hover:to-secondary transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
              >
                <Heart className="mr-2" size={18} />
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
