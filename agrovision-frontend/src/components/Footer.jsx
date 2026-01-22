import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-gray-100 via-white to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-200 py-8 mt-auto border-t border-green-400/10 shadow-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Leaf className="w-7 h-7 text-green-400 drop-shadow-lg" />
          <span className="font-extrabold text-xl tracking-wide">AgroVision</span>
        </div>
        <div className="text-sm font-medium px-4 py-2 rounded-lg">
          &copy; 2025 AgroVision. All rights reserved.
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-green-600 transition-colors font-semibold">Privacy Policy</a>
          <a href="#" className="hover:text-green-600 transition-colors font-semibold">Terms of Service</a>
          <Link to="/cookie-preferences" className="hover:text-green-600 transition-colors font-semibold">Cookie Preferences</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;