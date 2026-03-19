import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PlusIcon, 
  DocumentTextIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

const Requirements = () => {
  const [requirements, setRequirements] = useState([
    {
      id: 1,
      crop: 'Wheat',
      variety: 'Premium',
      quantity: '5000 kg',
      price: '₹45/kg',
      deadline: '2024-04-15',
      location: 'Mumbai Port',
      status: 'open',
      bids: 12
    },
    {
      id: 2,
      crop: 'Rice',
      variety: 'Basmati',
      quantity: '3000 kg',
      price: '₹60/kg',
      deadline: '2024-04-20',
      location: 'Chennai Port',
      status: 'in-progress',
      bids: 8
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Stock Requirements</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center space-x-2"
        >
          <PlusIcon className="w-5 h-5" />
          <span>New Requirement</span>
        </motion.button>
      </div>

      {/* Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {requirements.map((req) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{req.crop}</h3>
                <p className="text-sm text-gray-600">{req.variety}</p>
              </div>
              <span className={`px-3 py-1 text-xs rounded-full ${
                req.status === 'open' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
              }`}>
                {req.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Quantity:</span>
                <span className="font-medium">{req.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Target Price:</span>
                <span className="font-medium text-primary-600">{req.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Deadline:</span>
                <span className="font-medium">{req.deadline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Location:</span>
                <span className="font-medium">{req.location}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <span className="text-sm text-gray-600">{req.bids} bids received</span>
              <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                View Details →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Requirements;