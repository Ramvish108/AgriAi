import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBagIcon, 
  ClockIcon, 
  CurrencyRupeeIcon, 
  MapPinIcon, 
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/outline';

const DemandCard = ({ demand, onBid }) => {
  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'high': return 'bg-red-100 text-red-600';
      case 'medium': return 'bg-yellow-100 text-yellow-600';
      case 'low': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl flex items-center justify-center">
              <ShoppingBagIcon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">{demand.crop}</h3>
              <p className="text-sm text-gray-600">{demand.variety}</p>
            </div>
          </div>
          
          {/* Urgency Badge */}
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getUrgencyColor(demand.urgency)}`}>
            {demand.urgency} urgency
          </span>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CurrencyRupeeIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Target Price:</span>
            </div>
            <span className="font-semibold text-gray-900">₹{demand.targetPrice}/kg</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBagIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Quantity:</span>
            </div>
            <span className="font-semibold text-gray-900">{demand.quantity} kg</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ClockIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Deadline:</span>
            </div>
            <span className="font-semibold text-gray-900">
              {new Date(demand.deadline).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPinIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Location:</span>
            </div>
            <span className="font-semibold text-gray-900">{demand.location}</span>
          </div>
        </div>

        {/* AI Match Score */}
        {demand.matchScore && (
          <div className="mb-4 p-3 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ArrowTrendingUpIcon className="w-4 h-4 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">AI Match Score</span>
              </div>
              <div className="flex items-center">
                <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${demand.matchScore}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                  />
                </div>
                <span className="ml-2 text-sm font-bold text-primary-600">
                  {demand.matchScore}%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Bids Info */}
        <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
          <span>{demand.bidsCount || 0} bids</span>
          <span>Avg. bid: ₹{demand.averageBid || '—'}/kg</span>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onBid?.(demand)}
          className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
        >
          Place Bid
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DemandCard;