import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HomeIcon, 
  UserIcon, 
  ShoppingCartIcon,
  ChartBarIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  InformationCircleIcon,  // Changed from CookieIcon
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const Sitemap = () => {
  const sections = [
    {
      title: 'Main Pages',
      icon: HomeIcon,
      links: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Blog', path: '/blog' },
      ]
    },
    {
      title: 'For Farmers',
      icon: UserIcon,
      links: [
        { name: 'Farmer Dashboard', path: '/farmer/dashboard' },
        { name: 'Sell Crops', path: '/farmer/crops/add' },
        { name: 'My Inventory', path: '/farmer/inventory' },
        { name: 'Orders', path: '/farmer/orders' },
        { name: 'Farmer Guide', path: '/farmer-guide' },
        { name: 'Success Stories', path: '/success-stories' },
      ]
    },
    {
      title: 'For Customers',
      icon: ShoppingCartIcon,
      links: [
        { name: 'Customer Dashboard', path: '/customer/dashboard' },
        { name: 'Browse Products', path: '/customer/dashboard' },
        { name: 'Place Order', path: '/customer/place-order' },
        { name: 'Warehouses', path: '/customer/warehouses' },
        { name: 'Quality Guarantee', path: '/quality-guarantee' },
        { name: 'FAQs', path: '/faqs' },
      ]
    },
    {
      title: 'Support',
      icon: QuestionMarkCircleIcon,
      links: [
        { name: 'Help Center', path: '/help' },
        { name: 'Report Issue', path: '/report' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Cookie Policy', path: '/cookies' },
        { name: 'Disclaimer', path: '/disclaimer' },
      ]
    },
    {
      title: 'Legal',
      icon: ShieldCheckIcon,
      links: [
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Cookie Policy', path: '/cookies' },
        { name: 'Disclaimer', path: '/disclaimer' },
        { name: 'Sitemap', path: '/sitemap' },
      ]
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sitemap</h1>
          <p className="text-xl text-gray-600">Complete overview of all pages on AgroAI</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                  <section.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className="text-gray-600 hover:text-green-600 text-sm block py-1 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;