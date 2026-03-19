import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  ShoppingBagIcon,
  TruckIcon,
  CurrencyRupeeIcon,
  ChartPieIcon,
  Cog6ToothIcon,      // Changed from CogIcon
  DocumentTextIcon,    // Changed from DocumentReportIcon
  ArrowTrendingUpIcon  // Changed from TrendingUpIcon
} from '@heroicons/react/24/outline';
import ChartWidget from '../components/ChartWidget';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  useEffect(() => {
    fetchAdminData();
  }, [selectedPeriod]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStats({
        totalUsers: 15432,
        activeFarmers: 1234,
        activeCustomers: 3456,
        totalOrders: 892,
        revenue: 456789,
        avgOrderValue: 512,
        satisfaction: 94.5,
        platformGrowth: 23.4
      });
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const revenueData = [
    { name: 'Mon', revenue: 45000, orders: 45 },
    { name: 'Tue', revenue: 52000, orders: 52 },
    { name: 'Wed', revenue: 48000, orders: 48 },
    { name: 'Thu', revenue: 61000, orders: 61 },
    { name: 'Fri', revenue: 58000, orders: 58 },
    { name: 'Sat', revenue: 72000, orders: 72 },
    { name: 'Sun', revenue: 68000, orders: 68 },
  ];

  const userGrowthData = [
    { name: 'Jan', farmers: 850, customers: 2100 },
    { name: 'Feb', farmers: 920, customers: 2350 },
    { name: 'Mar', farmers: 1050, customers: 2680 },
    { name: 'Apr', farmers: 1180, customers: 2950 },
    { name: 'May', farmers: 1240, customers: 3200 },
    { name: 'Jun', farmers: 1350, customers: 3450 },
  ];

  const cropDistribution = [
    { name: 'Wheat', value: 35 },
    { name: 'Rice', value: 25 },
    { name: 'Corn', value: 20 },
    { name: 'Vegetables', value: 15 },
    { name: 'Others', value: 5 },
  ];

  const recentActivities = [
    { id: 1, user: 'Rajesh Kumar', action: 'Listed new crop', time: '5 min ago', status: 'success' },
    { id: 2, user: 'Priya Sharma', action: 'Placed order #1234', time: '12 min ago', status: 'success' },
    { id: 3, user: 'Sunil Patil', action: 'Completed payment', time: '25 min ago', status: 'success' },
    { id: 4, user: 'Anita Desai', action: 'Registered as farmer', time: '1 hour ago', status: 'pending' },
    { id: 5, user: 'Mohan Singh', action: 'Disputed order #1235', time: '2 hours ago', status: 'warning' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'success': return 'bg-green-100 text-green-600';
      case 'warning': return 'bg-yellow-100 text-yellow-600';
      case 'pending': return 'bg-blue-100 text-blue-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Platform overview and management</p>
          </div>
          <div className="flex space-x-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center">
              <DocumentTextIcon className="w-5 h-5 mr-2" />
              Generate Report
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: UsersIcon, label: 'Total Users', value: stats?.totalUsers.toLocaleString(), change: '+12%', color: 'from-blue-500 to-cyan-500' },
            { icon: ShoppingBagIcon, label: 'Total Orders', value: stats?.totalOrders.toLocaleString(), change: '+8%', color: 'from-green-500 to-emerald-500' },
            { icon: CurrencyRupeeIcon, label: 'Revenue', value: `₹${(stats?.revenue / 1000).toFixed(1)}K`, change: '+15%', color: 'from-purple-500 to-pink-500' },
            { icon: ArrowTrendingUpIcon, label: 'Growth', value: `${stats?.platformGrowth}%`, change: '+5%', color: 'from-orange-500 to-red-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ChartWidget
              title="Revenue Overview"
              data={revenueData}
              type="area"
              areas={[{ key: 'revenue', color: '#22c55e' }]}
              xAxisKey="name"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ChartWidget
              title="User Growth"
              data={userGrowthData}
              type="line"
              lines={[
                { key: 'farmers', color: '#22c55e' },
                { key: 'customers', color: '#3b82f6' }
              ]}
              xAxisKey="name"
            />
          </motion.div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-1"
          >
            <ChartWidget
              title="Crop Distribution"
              data={cropDistribution}
              type="pie"
              pieData={cropDistribution}
              showControls={false}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2"
          >
            <ChartWidget
              title="Orders vs Revenue"
              data={revenueData}
              type="bar"
              bars={[
                { key: 'orders', color: '#22c55e' },
                { key: 'revenue', color: '#3b82f6' }
              ]}
              xAxisKey="name"
            />
          </motion.div>
        </div>

        {/* Recent Activity and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * activity.id }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                        <UsersIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{activity.user}</p>
                        <p className="text-sm text-gray-600">{activity.action}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">{activity.time}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { icon: UsersIcon, label: 'Manage Users', color: 'bg-blue-500' },
                  { icon: ShoppingBagIcon, label: 'View Orders', color: 'bg-green-500' },
                  { icon: TruckIcon, label: 'Track Logistics', color: 'bg-purple-500' },
                  { icon: ChartPieIcon, label: 'Analytics', color: 'bg-orange-500' },
                  { icon: Cog6ToothIcon, label: 'Settings', color: 'bg-gray-500' },
                ].map((action, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;