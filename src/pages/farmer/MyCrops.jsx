import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  ChartBarIcon,
  CalendarIcon,
  CurrencyRupeeIcon
} from '@heroicons/react/24/outline';

const MyCrops = () => {
  const [crops, setCrops] = useState([
    {
      id: 1,
      name: 'Wheat',
      variety: 'Premium',
      season: 'Rabi',
      sowingDate: '2024-10-15',
      harvestDate: '2024-03-20',
      area: '2.5 acres',
      expectedYield: '1500 kg',
      status: 'growing',
      health: 'good'
    },
    {
      id: 2,
      name: 'Rice',
      variety: 'Basmati',
      season: 'Kharif',
      sowingDate: '2024-06-10',
      harvestDate: '2024-10-25',
      area: '3 acres',
      expectedYield: '2000 kg',
      status: 'harvested',
      health: 'excellent'
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Crops</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center space-x-2"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Add New Crop</span>
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Total Crops</p>
          <p className="text-2xl font-bold text-gray-900">12</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Growing</p>
          <p className="text-2xl font-bold text-green-600">8</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Harvested</p>
          <p className="text-2xl font-bold text-blue-600">4</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Total Yield</p>
          <p className="text-2xl font-bold text-yellow-600">3,500 kg</p>
        </div>
      </div>

      {/* Crops List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Season</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sowing Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harvest Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {crops.map((crop) => (
              <motion.tr
                key={crop.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ backgroundColor: '#f9fafb' }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="font-medium text-gray-900">{crop.name}</div>
                    <div className="text-sm text-gray-500">{crop.variety}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.season}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.sowingDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.harvestDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.area}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    crop.status === 'growing' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {crop.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <PencilIcon className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <TrashIcon className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyCrops;