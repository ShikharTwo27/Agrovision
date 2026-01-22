import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, LogOut, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const { user, logout } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/scan', label: 'Scan' },
    { to: '/assistant', label: 'Assistant' },
    { to: '/recommendations', label: 'Recommendations' },
    { to: '/history', label: 'History' },
    { to: '/about', label: 'About' },
  ];

  const getActive = (to) => location.pathname === to;

  return (
  <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 shadow-xl border-b border-green-400/20 print:hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-between items-center py-4 gap-2">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-extrabold text-green-600 dark:text-green-400 relative">
            <span className="absolute -inset-1 rounded-xl bg-gradient-to-r from-green-400 via-blue-400 to-green-400 opacity-30 blur-md animate-pulse"></span>
            <Leaf className="w-9 h-9 drop-shadow-lg animate-spin-slow" />
            <span className="relative z-10 tracking-wide drop-shadow-lg">AgroVision</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/scan">Scan</NavLink>
            <NavLink to="/assistant">Assistant</NavLink>
            <NavLink to="/recommendations">Recommendations</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/about">About</NavLink>
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-500 dark:hover:text-green-400 transition-colors duration-200 bg-gray-100 dark:bg-gray-800"
              >
                <Globe size={18} />
                <span className="text-sm font-semibold uppercase">{language}</span>
              </button>
              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-1 z-50">
                  <button
                    onClick={() => { changeLanguage('en'); setShowLangMenu(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${language === 'en' ? 'text-green-600 font-bold' : 'text-gray-700 dark:text-gray-200'}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => { changeLanguage('hi'); setShowLangMenu(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${language === 'hi' ? 'text-green-600 font-bold' : 'text-gray-700 dark:text-gray-200'}`}
                  >
                    हिन्दी
                  </button>
                  <button
                    onClick={() => { changeLanguage('gu'); setShowLangMenu(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${language === 'gu' ? 'text-green-600 font-bold' : 'text-gray-700 dark:text-gray-200'}`}
                  >
                    ગુજરાતી
                  </button>
                </div>
              )}
            </div>
            
            {user ? (
                  <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-500 dark:hover:text-green-400 transition-colors duration-200">
                    <LogOut size={18} />
                    Logout
                  </button>
            ) : (
              <NavLink to="/signup">Signup</NavLink>
            )}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-green-600 dark:text-green-400 bg-white/80 dark:bg-gray-900/80 rounded-full p-2 shadow-lg">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col space-y-2 pb-4 pt-2 bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg">
            <MobileNavLink to="/">Home</MobileNavLink>
            <MobileNavLink to="/scan">Scan</MobileNavLink>
            <MobileNavLink to="/assistant">Assistant</MobileNavLink>
            <MobileNavLink to="/recommendations">Recommendations</MobileNavLink>
            <MobileNavLink to="/history">History</MobileNavLink>
            <MobileNavLink to="/about">About</MobileNavLink>
            {user ? (
                <button onClick={logout} className="flex items-center gap-2 py-2 px-4 font-medium text-gray-700 dark:text-gray-200 hover:bg-green-100 dark:hover:bg-green-900 rounded-md transition-colors duration-200 w-full text-left">
                  <LogOut size={18} />
                  Logout
                </button>
            ) : (
              <MobileNavLink to="/signup">Signup</MobileNavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

const NavLink = ({ to, children, className = "" }) => (
  <Link to={to} className={`text-primary-500 dark:text-primary-100 font-medium hover:text-accent-100 dark:hover:text-accent-100 transition-colors duration-200 ${className} focus:outline-none focus:ring-2 focus:ring-primary-500`}>
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, className = "" }) => (
  <Link to={to} className={`block py-2 px-4 text-primary-500 dark:text-primary-100 font-medium hover:bg-accent-100 dark:hover:bg-primary-100 rounded-md transition-colors duration-200 ${className} focus:outline-none focus:ring-2 focus:ring-primary-500`}>
    {children}
  </Link>
);

export default Navbar;