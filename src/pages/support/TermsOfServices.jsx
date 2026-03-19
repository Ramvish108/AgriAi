import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';

const TermsOfService = () => {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing or using AgroAI platform, you agree to be bound by these Terms of Service. If you do not agree to all the terms, you may not access or use our services.'
    },
    {
      title: '2. User Accounts',
      content: 'You must create an account to use certain features. You are responsible for maintaining the security of your account and for all activities that occur under your account.'
    },
    {
      title: '3. User Responsibilities',
      content: 'As a user, you agree to provide accurate information, maintain the confidentiality of your account, and comply with all applicable laws and regulations.'
    },
    {
      title: '4. Transactions',
      content: 'All transactions between farmers and customers are facilitated through our platform. We ensure secure payments but are not responsible for the quality of products sold.'
    },
    {
      title: '5. Intellectual Property',
      content: 'The content, features, and functionality of AgroAI are owned by us and are protected by international copyright, trademark, and other intellectual property laws.'
    },
    {
      title: '6. Termination',
      content: 'We may terminate or suspend your account immediately, without prior notice, for any reason whatsoever, including breach of these Terms.'
    },
    {
      title: '7. Limitation of Liability',
      content: 'In no event shall AgroAI be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.'
    },
    {
      title: '8. Changes to Terms',
      content: 'We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the platform.'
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
              <ShieldCheckIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600">Last updated: January 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">
              Please read these Terms of Service carefully before using the AgroAI platform operated by AgroAI Technologies.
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

            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                For any questions regarding these Terms, please contact us at legal@agroai.com
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;