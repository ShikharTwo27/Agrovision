/**
 * Shimmer skeleton loader component for better loading UX
 */
function SkeletonLoader({ type = 'card', count = 1 }) {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 animate-pulse">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
          </div>
        );
      
      case 'history':
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/5"></div>
            </div>
          </div>
        );
      
      case 'text':
        return (
          <div className="space-y-2 animate-pulse">
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
          </div>
        );
      
      case 'image':
        return (
          <div className="bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse" style={{ aspectRatio: '1/1' }}>
            <div className="w-full h-full flex items-center justify-center">
              <div className="h-12 w-12 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
        );
    }
  };

  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="mb-4">
          {renderSkeleton()}
        </div>
      ))}
    </>
  );
}

export default SkeletonLoader;
