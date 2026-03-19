import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SunIcon, 
  CloudIcon,
  BeakerIcon,
  CurrencyRupeeIcon,
  ArrowTrendingUpIcon,
  ShoppingCartIcon,
  TruckIcon,
  DocumentTextIcon,
  LightBulbIcon,
  SparklesIcon,
  MapPinIcon,
  CalendarIcon,
  CheckCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import ChartWidget from '../components/ChartWidget';
import DemandCard from '../components/DemandCard';

const FarmerDashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCrop, setSelectedCrop] = useState('wheat');
  const [showSellModal, setShowSellModal] = useState(false);
  const [sellForm, setSellForm] = useState({
    crop: '',
    variety: '',
    quantity: '',
    price: '',
    harvestDate: '',
    location: ''
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setWeatherData({
        temperature: 28,
        condition: 'Sunny',
        humidity: 65,
        rainfall: 0,
        forecast: [
          { day: 'Mon', temp: 28, condition: 'Sunny' },
          { day: 'Tue', temp: 27, condition: 'Cloudy' },
          { day: 'Wed', temp: 29, condition: 'Sunny' },
          { day: 'Thu', temp: 26, condition: 'Rain' },
          { day: 'Fri', temp: 25, condition: 'Rain' },
        ]
      });

      setPredictions({
        yield: 1200,
        price: 45,
        demand: 850,
        confidence: 92,
        recommendations: [
          {
            id: 1,
            title: "Sell Wheat Now",
            description: "Current market prices are optimal for wheat. Expected price increase of 15% next week, but storage costs may reduce profits.",
            action: "sell",
            crop: "Wheat",
            quantity: 500,
            bestPrice: 45,
            confidence: 92,
            deadline: "2024-03-25",
            reason: "High market demand with limited supply in your region"
          },
          {
            id: 2,
            title: "Hold Tomatoes",
            description: "Tomato prices expected to rise by 25% in the next 10 days due to reduced supply from neighboring regions.",
            action: "hold",
            crop: "Tomatoes",
            quantity: 300,
            currentPrice: 35,
            predictedPrice: 44,
            confidence: 85,
            expectedDate: "2024-03-28",
            reason: "Weather forecast indicates supply shortage"
          },
          {
            id: 3,
            title: "Plant Organic Vegetables",
            description: "High demand for organic vegetables in urban markets. Premium prices available for certified organic produce.",
            action: "plant",
            crop: "Mixed Vegetables",
            potentialEarnings: 85000,
            confidence: 88,
            season: "Spring",
            reason: "Growing demand in nearby cities with shortage of organic suppliers"
          }
        ]
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSellSubmit = (e) => {
    e.preventDefault();
    console.log('Selling crop:', sellForm);
    setShowSellModal(false);
    // Implement sell logic
  };

  // Safe chart data with fallback values
  const chartData = [
    { name: 'Jan', yield: 400, price: 24, demand: 320 },
    { name: 'Feb', yield: 300, price: 13, demand: 280 },
    { name: 'Mar', yield: 200, price: 98, demand: 450 },
    { name: 'Apr', yield: 278, price: 39, demand: 380 },
    { name: 'May', yield: 189, price: 48, demand: 420 },
    { name: 'Jun', yield: 239, price: 38, demand: 390 },
  ].map(item => ({
    ...item,
    // Ensure all numeric values are valid numbers
    yield: typeof item.yield === 'number' && !isNaN(item.yield) ? item.yield : 0,
    price: typeof item.price === 'number' && !isNaN(item.price) ? item.price : 0,
    demand: typeof item.demand === 'number' && !isNaN(item.demand) ? item.demand : 0
  }));

  const demands = [
    {
      id: 1,
      crop: 'Wheat',
      variety: 'Premium',
      targetPrice: 45,
      quantity: 500,
      deadline: '2024-04-15',
      location: 'Pune',
      urgency: 'high',
      bidsCount: 5,
      matchScore: 92
    },
    {
      id: 2,
      crop: 'Rice',
      variety: 'Basmati',
      targetPrice: 60,
      quantity: 300,
      deadline: '2024-04-20',
      location: 'Nagpur',
      urgency: 'medium',
      bidsCount: 3,
      matchScore: 78
    },
    {
      id: 3,
      crop: 'Corn',
      variety: 'Sweet',
      targetPrice: 35,
      quantity: 800,
      deadline: '2024-04-10',
      location: 'Solapur',
      urgency: 'low',
      bidsCount: 2,
      matchScore: 65
    },
  ];

  const handleBid = (demand) => {
    console.log('Bidding on demand:', demand);
  };

  const getActionColor = (action) => {
    switch(action) {
      case 'sell': return 'from-green-500 to-emerald-500';
      case 'hold': return 'from-blue-500 to-cyan-500';
      case 'plant': return 'from-purple-500 to-pink-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getActionIcon = (action) => {
    switch(action) {
      case 'sell': return ShoppingCartIcon;
      case 'hold': return ArrowPathIcon;
      case 'plant': return SparklesIcon;
      default: return LightBulbIcon;
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Welcome and Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Farmer Dashboard</h1>
            <p className="text-green-600 mt-2">Welcome back, John! Here's your personalized farming insights.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSellModal(true)}
            className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold flex items-center space-x-2"
          >
            <ShoppingCartIcon className="w-5 h-5" />
            <span>Sell Your Crop</span>
          </motion.button>
        </motion.div>

        {/* AI Recommendations Section - Only render if predictions exists */}
        {predictions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                <SparklesIcon className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">AI-Powered Recommendations</h2>
              <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full font-semibold">
                {predictions?.confidence || 0}% Confidence
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {predictions?.recommendations?.map((rec, index) => {
                const ActionIcon = getActionIcon(rec.action);
                return (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                  >
                    {/* Gradient Header */}
                    <div className={`bg-gradient-to-r ${getActionColor(rec.action)} px-6 py-4`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <ActionIcon className="w-5 h-5 text-white" />
                          <span className="text-white font-semibold capitalize">{rec.action}</span>
                        </div>
                        <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                          {rec.confidence}% match
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{rec.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{rec.description}</p>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm">
                          <span className="text-gray-500 w-24">Crop:</span>
                          <span className="font-medium text-gray-800">{rec.crop}</span>
                        </div>
                        {rec.quantity && (
                          <div className="flex items-center text-sm">
                            <span className="text-gray-500 w-24">Quantity:</span>
                            <span className="font-medium text-gray-800">{rec.quantity} kg</span>
                          </div>
                        )}
                        {rec.bestPrice && (
                          <div className="flex items-center text-sm">
                            <span className="text-gray-500 w-24">Best Price:</span>
                            <span className="font-medium text-green-600">₹{rec.bestPrice}/kg</span>
                          </div>
                        )}
                        {rec.predictedPrice && (
                          <div className="flex items-center text-sm">
                            <span className="text-gray-500 w-24">Predicted:</span>
                            <span className="font-medium text-blue-600">₹{rec.predictedPrice}/kg</span>
                          </div>
                        )}
                      </div>

                      {/* Reason */}
                      <div className="bg-green-50 rounded-lg p-3 mb-4">
                        <p className="text-xs text-green-700">
                          <span className="font-semibold">Why: </span>
                          {rec.reason}
                        </p>
                      </div>

                      {/* Action Button */}
                      {rec.action === 'sell' && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setSellForm({
                              ...sellForm,
                              crop: rec.crop,
                              quantity: rec.quantity
                            });
                            setShowSellModal(true);
                          }}
                          className="w-full py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                        >
                          Sell Now
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Weather Widget - Safe rendering with fallbacks */}
        {weatherData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-green-600 via-green-500 to-blue-500 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <CloudIcon className="w-5 h-5 mr-2" />
                    Today's Weather
                  </h3>
                  <div className="flex items-center space-x-4">
                    <div className="text-5xl font-bold">{weatherData?.temperature ?? 0}°C</div>
                    <div className="text-white/90">{weatherData?.condition || 'N/A'}</div>
                  </div>
                  <div className="flex space-x-4 mt-4">
                    <div className="bg-white/20 px-3 py-1 rounded-full">Humidity: {weatherData?.humidity ?? 0}%</div>
                    <div className="bg-white/20 px-3 py-1 rounded-full">Rainfall: {weatherData?.rainfall ?? 0}mm</div>
                  </div>
                </div>
                <div className="text-6xl">
                  <SunIcon className="w-20 h-20" />
                </div>
              </div>
              
              {/* 5-day forecast */}
              <div className="grid grid-cols-5 gap-4 mt-6 pt-6 border-t border-white/20">
                {weatherData?.forecast?.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm font-medium">{day?.day || 'N/A'}</div>
                    <div className="text-xl font-bold mt-1">{day?.temp ?? 0}°</div>
                    <div className="text-xs mt-1 opacity-80">{day?.condition || 'N/A'}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats Grid - Safe values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: BeakerIcon, label: 'Soil Health', value: '85%', color: 'from-green-500 to-emerald-500' },
            { icon: ArrowTrendingUpIcon, label: 'Yield Prediction', value: predictions?.yield ? `${predictions.yield}kg` : '0kg', color: 'from-blue-500 to-cyan-500' },
            { icon: CurrencyRupeeIcon, label: 'Price Forecast', value: predictions?.price ? `₹${predictions.price}/kg` : '₹0/kg', color: 'from-purple-500 to-pink-500' },
            { icon: ShoppingCartIcon, label: 'Market Demand', value: predictions?.demand ? `${predictions.demand}kg` : '0kg', color: 'from-orange-500 to-red-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 3) }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-sm text-gray-600 mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['overview', 'analytics', 'demands', 'recommendations'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 relative font-medium text-sm transition-colors duration-300 ${
                    activeTab === tab
                      ? 'text-green-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600"
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Crop Yield Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Crop Yield Analysis</h3>
              {chartData && chartData.length > 0 ? (
                <ChartWidget
                  data={chartData}
                  type="line"
                  lines={[{ key: 'yield', color: '#22c55e' }]}
                  xAxisKey="name"
                />
              ) : (
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No yield data available</p>
                </div>
              )}
            </div>

            {/* Price Trends Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Price Trends</h3>
              {chartData && chartData.length > 0 ? (
                <ChartWidget
                  data={chartData}
                  type="area"
                  areas={[{ key: 'price', color: '#3b82f6' }]}
                  xAxisKey="name"
                />
              ) : (
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No price data available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Demand vs Supply</h3>
              {chartData && chartData.length > 0 ? (
                <ChartWidget
                  data={chartData}
                  type="bar"
                  bars={[
                    { key: 'demand', color: '#22c55e' },
                    { key: 'yield', color: '#3b82f6' }
                  ]}
                  xAxisKey="name"
                />
              ) : (
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No data available</p>
                </div>
              )}
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Profit Margins</h3>
              {chartData && chartData.length > 0 ? (
                <ChartWidget
                  data={chartData}
                  type="line"
                  lines={[
                    { key: 'price', color: '#22c55e' },
                    { key: 'demand', color: '#3b82f6' }
                  ]}
                  xAxisKey="name"
                />
              ) : (
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No data available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'demands' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demands.map((demand, index) => (
              <DemandCard
                key={demand.id}
                demand={demand}
                onBid={handleBid}
              />
            ))}
          </div>
        )}

        {activeTab === 'recommendations' && predictions?.recommendations && (
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Detailed Recommendations</h3>
            <div className="space-y-4">
              {predictions.recommendations.map((rec) => (
                <div key={rec.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 bg-gradient-to-r ${getActionColor(rec.action)} rounded-lg`}>
                        {React.createElement(getActionIcon(rec.action), { className: "w-5 h-5 text-white" })}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{rec.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">
                      {rec.confidence}% confidence
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sell Crop Modal */}
      <AnimatePresence>
        {showSellModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSellModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4">
                <h3 className="text-xl font-bold text-white">Sell Your Crop</h3>
              </div>
              <form onSubmit={handleSellSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Crop Type</label>
                  <select
                    value={sellForm.crop}
                    onChange={(e) => setSellForm({...sellForm, crop: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Crop</option>
                    <option value="wheat">Wheat</option>
                    <option value="rice">Rice</option>
                    <option value="corn">Corn</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="fruits">Fruits</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Variety</label>
                  <input
                    type="text"
                    value={sellForm.variety}
                    onChange={(e) => setSellForm({...sellForm, variety: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Premium, Organic"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (kg)</label>
                    <input
                      type="number"
                      value={sellForm.quantity}
                      onChange={(e) => setSellForm({...sellForm, quantity: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price per kg (₹)</label>
                    <input
                      type="number"
                      value={sellForm.price}
                      onChange={(e) => setSellForm({...sellForm, price: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Harvest Date</label>
                  <input
                    type="date"
                    value={sellForm.harvestDate}
                    onChange={(e) => setSellForm({...sellForm, harvestDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={sellForm.location}
                    onChange={(e) => setSellForm({...sellForm, location: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your farm location"
                    required
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSellModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    List for Sale
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FarmerDashboard;