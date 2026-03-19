import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBagIcon,
  TruckIcon,
  CurrencyRupeeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD001',
      customer: 'ABC Exports Ltd',
      crop: 'Wheat',
      quantity: 1000,
      price: 45,
      total: 45000,
      status: 'pending',
      orderDate: '2024-03-15',
      deliveryDate: '2024-03-25',
      paymentStatus: 'pending'
    },
    {
      id: 'ORD002',
      customer: 'XYZ Industries',
      crop: 'Rice',
      quantity: 500,
      price: 60,
      total: 30000,
      status: 'confirmed',
      orderDate: '2024-03-14',
      deliveryDate: '2024-03-22',
      paymentStatus: 'partial'
    },
    {
      id: 'ORD003',
      customer: 'Global Foods',
      crop: 'Corn',
      quantity: 2000,
      price: 35,
      total: 70000,
      status: 'shipped',
      orderDate: '2024-03-10',
      deliveryDate: '2024-03-20',
      paymentStatus: 'completed'
    },
    {
      id: 'ORD004',
      customer: 'Fresh Mart',
      crop: 'Potato',
      quantity: 800,
      price: 25,
      total: 20000,
      status: 'delivered',
      orderDate: '2024-03-05',
      deliveryDate: '2024-03-15',
      paymentStatus: 'completed'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'confirmed': return 'bg-blue-100 text-blue-600';
      case 'shipped': return 'bg-purple-100 text-purple-600';
      case 'delivered': return 'bg-green-100 text-green-600';
      case 'cancelled': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'partial': return 'bg-orange-100 text-orange-600';
      case 'completed': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const filteredOrders = orders.filter(order => 
    filter === 'all' ? true : order.status === filter
  );

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    revenue: orders.reduce((sum, o) => sum + o.total, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-900">My Orders</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Shipped</p>
          <p className="text-2xl font-bold text-purple-600">{stats.shipped}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Delivered</p>
          <p className="text-2xl font-bold text-green-600">{stats.delivered}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Revenue</p>
          <p className="text-2xl font-bold text-primary-600">₹{stats.revenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium capitalize whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              {/* Left Section */}
              <div className="flex-1">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <ShoppingBagIcon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">{order.customer}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-gray-500">Crop</p>
                    <p className="font-medium">{order.crop}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Quantity</p>
                    <p className="font-medium">{order.quantity} kg</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Price/kg</p>
                    <p className="font-medium">₹{order.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="font-medium text-primary-600">₹{order.total.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mt-4 text-sm">
                  <div className="flex items-center text-gray-500">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    Ordered: {order.orderDate}
                  </div>
                  <div className="flex items-center text-gray-500">
                    <TruckIcon className="w-4 h-4 mr-1" />
                    Delivery: {order.deliveryDate}
                  </div>
                </div>
              </div>

              {/* Right Section - Status */}
              <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end space-y-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                  Payment: {order.paymentStatus}
                </span>
                
                {/* Action Buttons */}
                <div className="flex space-x-2 mt-2">
                  {order.status === 'pending' && (
                    <>
                      <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
                        Accept
                      </button>
                      <button className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">
                        Reject
                      </button>
                    </>
                  )}
                  {order.status === 'confirmed' && (
                    <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                      Ready for Dispatch
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700">
                      Update Tracking
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Orders;