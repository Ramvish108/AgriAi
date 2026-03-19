import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheckIcon } from '@heroicons/react/24/outline'; // Changed from CookieIcon

const CookiePolicy = () => {
  const [cookieSettings, setCookieSettings] = useState({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false
  });

  const cookieTypes = [
    {
      name: 'Essential Cookies',
      key: 'essential',
      description: 'These cookies are necessary for the website to function and cannot be switched off.',
      always: true
    },
    {
      name: 'Functional Cookies',
      key: 'functional',
      description: 'These cookies enable personalized features and remember your preferences.',
      always: false
    },
    {
      name: 'Analytics Cookies',
      key: 'analytics',
      description: 'These cookies help us understand how visitors interact with our website.',
      always: false
    },
    {
      name: 'Marketing Cookies',
      key: 'marketing',
      description: 'These cookies are used to deliver relevant advertisements.',
      always: false
    }
  ];

  const handleSavePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookieSettings));
    alert('Cookie preferences saved!');
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-full">
              <ShieldCheckIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cookie Policy</h1>
          <p className="text-gray-600">Last updated: January 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <p className="text-gray-600 mb-6">
            This Cookie Policy explains how AgroAI uses cookies and similar technologies to recognize you when you visit our platform.
          </p>

          <div className="space-y-6 mb-8">
            {cookieTypes.map((cookie, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{cookie.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{cookie.description}</p>
                </div>
                <div className="ml-4">
                  {cookie.always ? (
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                      Always Active
                    </span>
                  ) : (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cookieSettings[cookie.key]}
                        onChange={(e) => setCookieSettings({
                          ...cookieSettings,
                          [cookie.key]: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleSavePreferences}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Save Preferences
            </button>
            <button
              onClick={() => {
                setCookieSettings({
                  essential: true,
                  functional: true,
                  analytics: true,
                  marketing: true
                });
              }}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              Accept All
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            You can change your cookie preferences at any time by clicking the "Cookie Settings" link in the footer.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;