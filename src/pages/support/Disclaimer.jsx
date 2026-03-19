import React from 'react';
import { motion } from 'framer-motion';
import { InformationCircleIcon } from '@heroicons/react/24/outline';

const Disclaimer = () => {
  const disclaimers = [
    {
      title: 'General Information',
      content: 'The information provided on AgroAI is for general informational purposes only. While we strive to keep the information accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability of the information.'
    },
    {
      title: 'Professional Advice',
      content: 'The content on this platform is not intended to be a substitute for professional agricultural, financial, or legal advice. Always seek the advice of qualified professionals with any questions you may have regarding your specific situation.'
    },
    {
      title: 'Product Quality',
      content: 'AgroAI facilitates transactions between farmers and customers but does not guarantee the quality, safety, or authenticity of products listed on the platform. Users are encouraged to verify product details and seller credentials before making purchases.'
    },
    {
      title: 'Price Information',
      content: 'Prices displayed on the platform are for informational purposes and may vary based on market conditions, location, and other factors. Final prices are determined between buyers and sellers during transactions.'
    },
    {
      title: 'Third-Party Links',
      content: 'Our platform may contain links to third-party websites. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites.'
    },
    {
      title: 'Limitation of Liability',
      content: 'In no event shall AgroAI be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in any way connected with the use of our platform or the information contained herein.'
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full">
              <InformationCircleIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Disclaimer</h1>
          <p className="text-gray-600">Last updated: January 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <p className="text-gray-600 mb-6">
            Please read this disclaimer carefully before using the AgroAI platform.
          </p>

          {disclaimers.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="mb-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h2>
              <p className="text-gray-600">{item.content}</p>
            </motion.div>
          ))}

          <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-700">
              By using AgroAI, you acknowledge that you have read, understood, and agree to be bound by this disclaimer.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Disclaimer;