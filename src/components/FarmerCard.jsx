import React from 'react';
import { motion } from 'framer-motion';
import { 
 UserIcon, 
  MapPinIcon, 
  StarIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const FarmerCard = ({ farmer, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer card-hover"
      onClick={() => onSelect?.(farmer)}
    >
      {/* Header with gradient */}
      <div className="h-24 bg-gradient-to-r from-primary-500 to-accent-500 relative">
        <div className="absolute -bottom-12 left-6">
          <div className="w-24 h-24 rounded-full border-4 border-white bg-gradient-to-r from-primary-400 to-accent-400 flex items-center justify-center">
            <span className="text-white text-3xl font-bold">
              {farmer.name?.charAt(0) || 'F'}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{farmer.name}</h3>
            <div className="flex items-center space-x-1 mt-1">
              <MapPinIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">{farmer.location}</span>
            </div>
          </div>
          
          {/* Rating */}
          <div className="flex items-center space-x-1 bg-yellow-100 px-3 py-1 rounded-full">
            <StarIcon className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-semibold text-yellow-700">
              {farmer.rating || '4.5'}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-primary-600">
              {farmer.cropsCount || 0}
            </div>
            <div className="text-xs text-gray-500">Crops</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary-600">
              {farmer.totalSales || 0}
            </div>
            <div className="text-xs text-gray-500">Sales</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary-600">
              {farmer.experience || 0}y
            </div>
            <div className="text-xs text-gray-500">Exp</div>
          </div>
        </div>

        {/* Contact Icons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <EnvelopeIcon className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            whileHover={{ x: 5 }}
            className="text-primary-600 font-medium text-sm flex items-center"
          >
            View Profile
            <ChevronRightIcon className="w-4 h-4 ml-1" />
          </motion.div>
        </div>
      </div>

      {/* Badge for verified farmers */}
      {farmer.verified && (
        <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
          Verified
        </div>
      )}
    </motion.div>
  );
};

export default FarmerCard;