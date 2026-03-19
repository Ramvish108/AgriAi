import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  UserGroupIcon,
  TruckIcon,
  CurrencyRupeeIcon,
  ShieldCheckIcon,
  ChevronDownIcon,
  ShoppingCartIcon,  // Added missing import
  HomeIcon,          // Added for completeness
  UserIcon,          // Added for completeness
  Cog6ToothIcon      // Added for completeness
} from '@heroicons/react/24/outline';

const HelpCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const categories = [
    {
      title: 'Getting Started',
      icon: UserGroupIcon,
      links: ['Create Account', 'Verify Your Identity', 'Set Up Profile', 'Understanding Dashboard']
    },
    {
      title: 'For Farmers',
      icon: TruckIcon,
      links: ['How to Sell Crops', 'Pricing Guidelines', 'Quality Standards', 'Payment Process']
    },
    {
      title: 'For Customers',
      icon: ShoppingCartIcon,  // This was missing
      links: ['How to Buy', 'Delivery Options', 'Return Policy', 'Track Order']
    },
    {
      title: 'Payments & Pricing',
      icon: CurrencyRupeeIcon,
      links: ['Payment Methods', 'Transaction Fees', 'Refund Process', 'Invoice Generation']
    },
    {
      title: 'Account & Security',
      icon: ShieldCheckIcon,
      links: ['Change Password', 'Two-Factor Authentication', 'Privacy Settings', 'Delete Account']
    }
  ];

  const faqs = [
    {
      question: 'How do I create an account?',
      answer: 'Click on "Sign Up" button, choose your role (Farmer/Customer), fill in your details, and verify your email address. The process takes less than 5 minutes.'
    },
    {
      question: 'How do I sell my crops?',
      answer: 'Farmers can list their crops by going to the Farmer Dashboard, clicking on "Add Crop", and filling in the details like crop type, quantity, price, and harvest date.'
    },
    {
      question: 'How do I place an order?',
      answer: 'Customers can browse products, add items to cart, and proceed to checkout. You can choose delivery options and make payment through various methods.'
    },
    {
      question: 'What are the payment options?',
      answer: 'We accept all major payment methods including Credit/Debit cards, UPI, NetBanking, and digital wallets. Payments are processed securely.'
    },
    {
      question: 'How is quality ensured?',
      answer: 'All products go through AI-powered quality checks and are verified by our team. Farmers with high ratings and verified documents get preference.'
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to your questions and learn how to make the most of AgroAI
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help articles, FAQs, and more..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg"
            />
          </div>
        </motion.div>

        {/* Help Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.links.map((link, idx) => (
                  <li key={idx}>
                    <button className="text-gray-600 hover:text-green-600 text-sm transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* FAQs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <div className="flex items-center space-x-3 mb-6">
            <QuestionMarkCircleIcon className="w-8 h-8 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  <ChevronDownIcon className={`w-5 h-5 text-gray-500 transition-transform ${
                    openFaq === index ? 'transform rotate-180' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="p-4 bg-white">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl shadow-xl p-8 text-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Still Need Help?</h3>
            <p className="text-white/90">Our support team is here to assist you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center p-4 bg-white/10 rounded-lg">
              <PhoneIcon className="w-8 h-8 mb-2" />
              <h4 className="font-semibold mb-1">Call Us</h4>
              <p className="text-sm text-white/80">+91 98765 43210</p>
              <p className="text-xs text-white/60">Mon-Sat, 9AM-6PM</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/10 rounded-lg">
              <EnvelopeIcon className="w-8 h-8 mb-2" />
              <h4 className="font-semibold mb-1">Email Us</h4>
              <p className="text-sm text-white/80">support@agroai.com</p>
              <p className="text-xs text-white/60">24/7 Support</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/10 rounded-lg">
              <ChatBubbleLeftRightIcon className="w-8 h-8 mb-2" />
              <h4 className="font-semibold mb-1">Live Chat</h4>
              <p className="text-sm text-white/80">Chat with us</p>
              <p className="text-xs text-white/60">Instant response</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HelpCenter;