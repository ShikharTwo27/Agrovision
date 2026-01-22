import { Leaf } from 'lucide-react';

/**
 * Professional animated loading indicator with leaf icon
 * Used throughout the app for loading states
 */
function LoadingLeaf({ size = 'md', message = 'Loading...' }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="relative">
        {/* Outer pulse ring */}
        <div className="absolute inset-0 rounded-full bg-agro-200 animate-ping opacity-75"></div>
        
        {/* Leaf icon with grow animation */}
        <div className={`relative ${sizeClasses[size]} text-agro-600 animate-leaf-grow`}>
          <Leaf className="w-full h-full" />
        </div>
      </div>
      
      {message && (
        <p className="text-gray-600 dark:text-gray-300 text-sm font-medium animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}

export default LoadingLeaf;
