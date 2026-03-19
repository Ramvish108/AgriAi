import React from 'react';
import { motion } from 'framer-motion';
import { LockClosedIcon } from '@heroicons/react/24/outline';

const PrivacyPolicy = () => {
  const sections = [
    {
      title: 'Information We Collect',
      content: 'We collect information you provide directly, such as when you create an account, list products, make purchases, or contact support. This may include your name, email, phone number, address, and payment information.'
    },
    {
      title: 'How We Use Your Information',
      content: 'We use the information to provide, maintain, and improve our services, process transactions, send notifications, and personalize your experience. We also use it for fraud prevention and security purposes.'
    },
    {
      title: 'Information Sharing',
      content: 'We do not sell your personal information. We may share information with farmers/customers to facilitate transactions, with service providers who assist our operations, or when required by law.'
    },
    {
      title: 'Data Security',
      content: 'We implement industry-standard security measures to protect your information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.'
    },
    {
      title: 'Your Rights',
      content: 'You have the right to access, correct, or delete your personal information. You may also opt-out of marketing communications at any time.'
    },
    {
      title: 'Cookies',
      content: 'We use cookies and similar technologies to enhance your experience, analyze usage, and personalize content. You can control cookies through your browser settings.'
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
            <div className="p-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-full">
              <LockClosedIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: January 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <p className="text-gray-600 mb-6">
            At AgroAI, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.
          </p>

          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="mb-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{section.title}</h2>
              <p className="text-gray-600">{section.content}</p>
            </motion.div>
          ))}

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              For privacy-related inquiries, please contact our Data Protection Officer at privacy@agroai.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;