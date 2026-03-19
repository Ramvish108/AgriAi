import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SparklesIcon,
  ChartBarIcon,
  LightBulbIcon,
  CurrencyRupeeIcon,
  CalendarIcon,
  CloudIcon
} from '@heroicons/react/24/outline';

const AIRecommendations = () => {
  const [activeTab, setActiveTab] = useState('crops');

  const recommendations = {
    crops: [
      {
        crop: 'Wheat',
        confidence: 92,
        reason: 'High demand expected in next quarter',
        season: 'Rabi',
        duration: '120 days',
        expectedProfit: '₹45,000/acre'
      },
      {
        crop: 'Rice',
        confidence: 85,
        reason: 'Favorable weather conditions',
        season: 'Kharif',
        duration: '150 days',
        expectedProfit: '₹55,000/acre'
      }
    ],
    prices: [
      {
        crop: 'Wheat',
        currentPrice: '₹45/kg',
        predictedPrice: '₹48/kg',
        trend: 'up',
        confidence: 88
      },
      {
        crop: 'Rice',
        currentPrice: '₹60/kg',
        predictedPrice: '₹58/kg',
        trend: 'down',
        confidence: 82
      }
    ]
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI Recommendations</h1>
              <p className="text-gray-600">Smart insights powered by AgroAI engine</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            {['crops', 'prices', 'weather', 'demand'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 relative font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'text-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'crops' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.crops.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{rec.crop}</h3>
                    <p className="text-sm text-gray-600">{rec.reason}</p>
                  </div>
                  <div className="bg-green-100 px-3 py-1 rounded-full">
                    <span className="text-sm font-semibold text-green-600">{rec.confidence}% Match</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-gray-500">Season</p>
                    <p className="font-medium">{rec.season}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-medium">{rec.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Expected Profit</p>
                    <p className="font-medium text-green-600">{rec.expectedProfit}</p>
                  </div>
                </div>

                <button className="mt-4 w-full py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors">
                  View Detailed Analysis
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRecommendations;