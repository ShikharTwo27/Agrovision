import { useState, useEffect } from 'react';
import { Cookie, Check, X } from 'lucide-react';
import { toast } from 'react-toastify';

function CookiePreferences() {
  const [preferences, setPreferences] = useState({
    necessary: true, // Always enabled, cannot be disabled
    functional: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedPreferences = localStorage.getItem('cookiePreferences');
    if (savedPreferences) {
      try {
        const parsed = JSON.parse(savedPreferences);
        setPreferences({ ...preferences, ...parsed, necessary: true });
      } catch (error) {
        console.error('Error loading cookie preferences:', error);
      }
    }
  }, []);

  const handleToggle = (key) => {
    if (key === 'necessary') return; // Cannot toggle necessary cookies
    
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
    toast.success('Cookie preferences saved successfully!');
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted));
    toast.success('All cookies accepted!');
  };

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    };
    setPreferences(onlyNecessary);
    localStorage.setItem('cookiePreferences', JSON.stringify(onlyNecessary));
    toast.success('Only necessary cookies enabled!');
  };

  const cookieCategories = [
    {
      key: 'necessary',
      title: 'Necessary Cookies',
      description: 'These cookies are essential for the website to function properly. They enable basic features like page navigation and access to secure areas. The website cannot function properly without these cookies.',
      required: true,
    },
    {
      key: 'functional',
      title: 'Functional Cookies',
      description: 'These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.',
      required: false,
    },
    {
      key: 'analytics',
      title: 'Analytics Cookies',
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
      required: false,
    },
    {
      key: 'marketing',
      title: 'Marketing Cookies',
      description: 'These cookies are used to track visitors across websites to display relevant advertisements and marketing campaigns.',
      required: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-agro-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-agro-500 rounded-full shadow-lg">
              <Cookie size={48} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Cookie Preferences
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Manage your cookie preferences to control how we use cookies on AgroVision. 
            You can customize your settings based on the type of cookies you want to allow.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
          <div className="space-y-6">
            {cookieCategories.map((category) => (
              <div
                key={category.key}
                className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {category.title}
                      </h3>
                      {category.required && (
                        <span className="px-2 py-1 text-xs font-medium bg-agro-100 text-agro-800 rounded-full">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => handleToggle(category.key)}
                      disabled={category.required}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                        preferences[category.key]
                          ? 'bg-agro-500'
                          : 'bg-gray-300 dark:bg-gray-600'
                      } ${category.required ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform ${
                          preferences[category.key] ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleRejectAll}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <X size={20} />
            Reject All
          </button>
          <button
            onClick={handleSavePreferences}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Check size={20} />
            Save Preferences
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-6 py-3 bg-agro-500 text-white rounded-xl font-semibold hover:bg-agro-600 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Check size={20} />
            Accept All
          </button>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            About Cookies
          </h3>
          <p className="text-blue-800 dark:text-blue-200 text-sm leading-relaxed">
            Cookies are small text files that are placed on your device to help us provide you with a better experience. 
            We use cookies to remember your preferences, analyze site traffic, and improve our services. 
            You can change your cookie settings at any time by visiting this page.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CookiePreferences;
