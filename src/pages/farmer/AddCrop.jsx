import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { 
  CalendarIcon, 
  MapPinIcon, 
  CurrencyRupeeIcon,
  BeakerIcon,
  CloudIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

const AddCrop = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const crops = [
    'Wheat', 'Rice', 'Corn', 'Barley', 'Soybean', 'Cotton',
    'Sugarcane', 'Potato', 'Tomato', 'Onion', 'Peas', 'Chickpea'
  ];

  const seasons = ['Rabi', 'Kharif', 'Zaid'];
  const soilTypes = ['Alluvial', 'Black', 'Red', 'Laterite', 'Desert', 'Mountain'];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Crop added successfully!');
      navigate('/farmer/crops');
    } catch (error) {
      toast.error('Failed to add crop. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate('/farmer/crops')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-1" />
            Back to Crops
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Add New Crop</h1>
          <p className="text-gray-600 mt-2">Enter the details of your crop planning</p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Crop Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Name *
                  </label>
                  <select
                    {...register('cropName', { required: 'Crop name is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Crop</option>
                    {crops.map(crop => (
                      <option key={crop} value={crop}>{crop}</option>
                    ))}
                  </select>
                  {errors.cropName && (
                    <p className="mt-1 text-sm text-red-600">{errors.cropName.message}</p>
                  )}
                </div>

                {/* Variety */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Variety *
                  </label>
                  <input
                    type="text"
                    {...register('variety', { required: 'Variety is required' })}
                    placeholder="e.g., Premium, Basmati, etc."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  {errors.variety && (
                    <p className="mt-1 text-sm text-red-600">{errors.variety.message}</p>
                  )}
                </div>

                {/* Season */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Season *
                  </label>
                  <select
                    {...register('season', { required: 'Season is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Season</option>
                    {seasons.map(season => (
                      <option key={season} value={season}>{season}</option>
                    ))}
                  </select>
                  {errors.season && (
                    <p className="mt-1 text-sm text-red-600">{errors.season.message}</p>
                  )}
                </div>

                {/* Soil Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Soil Type *
                  </label>
                  <select
                    {...register('soilType', { required: 'Soil type is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Soil Type</option>
                    {soilTypes.map(soil => (
                      <option key={soil} value={soil}>{soil}</option>
                    ))}
                  </select>
                  {errors.soilType && (
                    <p className="mt-1 text-sm text-red-600">{errors.soilType.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Growing Schedule</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sowing Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sowing Date *
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      {...register('sowingDate', { required: 'Sowing date is required' })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.sowingDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.sowingDate.message}</p>
                  )}
                </div>

                {/* Expected Harvest Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Harvest Date *
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      {...register('harvestDate', { required: 'Harvest date is required' })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.harvestDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.harvestDate.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Area and Yield */}
            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Area & Yield</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Area */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Area (in acres) *
                  </label>
                  <div className="relative">
                    <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      step="0.01"
                      {...register('area', { 
                        required: 'Area is required',
                        min: { value: 0.1, message: 'Area must be at least 0.1 acres' }
                      })}
                      placeholder="e.g., 2.5"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.area && (
                    <p className="mt-1 text-sm text-red-600">{errors.area.message}</p>
                  )}
                </div>

                {/* Expected Yield */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Yield (in kg) *
                  </label>
                  <div className="relative">
                    <BeakerIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      {...register('expectedYield', { 
                        required: 'Expected yield is required',
                        min: { value: 1, message: 'Yield must be at least 1 kg' }
                      })}
                      placeholder="e.g., 1500"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.expectedYield && (
                    <p className="mt-1 text-sm text-red-600">{errors.expectedYield.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Cost and Price */}
            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Cost & Price</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Cost per kg */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cost per kg (₹) *
                  </label>
                  <div className="relative">
                    <CurrencyRupeeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      {...register('costPerKg', { 
                        required: 'Cost per kg is required',
                        min: { value: 1, message: 'Cost must be at least ₹1' }
                      })}
                      placeholder="e.g., 25"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.costPerKg && (
                    <p className="mt-1 text-sm text-red-600">{errors.costPerKg.message}</p>
                  )}
                </div>

                {/* Expected Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Selling Price (₹/kg) *
                  </label>
                  <div className="relative">
                    <CurrencyRupeeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      {...register('expectedPrice', { 
                        required: 'Expected price is required',
                        min: { value: 1, message: 'Price must be at least ₹1' }
                      })}
                      placeholder="e.g., 45"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  {errors.expectedPrice && (
                    <p className="mt-1 text-sm text-red-600">{errors.expectedPrice.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="border-t pt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                {...register('notes')}
                rows="4"
                placeholder="Any additional information about your crop..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              ></textarea>
            </div>

            {/* AI Recommendation Preview */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CloudIcon className="w-5 h-5 text-primary-600 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-gray-900">AI Recommendation</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Based on your soil type and season, adding organic compost can increase yield by 15-20%.
                    Consider crop rotation with legumes for better soil health.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/farmer/crops')}
                className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-accent-700 disabled:opacity-50 flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Adding Crop...</span>
                  </>
                ) : (
                  <span>Add Crop</span>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddCrop;