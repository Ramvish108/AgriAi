import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SparklesIcon,
  UserIcon,
  PaperAirplaneIcon,
  ChatBubbleLeftRightIcon,
  BeakerIcon,
  CloudIcon,
  CurrencyRupeeIcon,
  CalendarIcon,
  MapPinIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const CustomerDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'Guest User',
    preferences: [],
    location: '',
    budget: '',
    requirements: []
  });
  const [showProfile, setShowProfile] = useState(false);
  
  // Refs for scrolling and input focus
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Chat history states
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      type: 'bot',
      message: 'Hello! I am your AI Agricultural Assistant. I can help you find the best produce based on your requirements. What are you looking for today?',
      timestamp: new Date().toISOString(),
      options: ['Fresh Vegetables', 'Organic Grains', 'Seasonal Fruits', 'Premium Products']
    }
  ]);

  useEffect(() => {
    // Simulate initial loading
    setTimeout(() => {
      setLoading(false);
      setMessages(chatHistory);
    }, 1500);
  }, []);

  // Auto-scroll to bottom of messages whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  const handleSendMessage = async (e) => {
    // Prevent default form submission and event bubbling
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: inputMessage,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    
    // Clear input and focus
    setInputMessage('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
    
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      generateAIResponse(inputMessage);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent newline
      handleSendMessage(e);
    }
  };

  const generateAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    let response = {};
    let suggestions = [];

    // AI logic to analyze user input and generate response
    if (input.includes('vegetable') || input.includes('tomato') || input.includes('potato')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Based on your interest in vegetables, I can help you find the best options. Could you tell me more about:',
        timestamp: new Date().toISOString(),
        options: ['Quantity needed', 'Preferred quality', 'Budget range', 'Delivery timeline']
      };
      suggestions = ['Organic tomatoes available in Pune region', 'Fresh potatoes from local farms', 'Mixed vegetable packs with 90% freshness score'];
    }
    else if (input.includes('grain') || input.includes('wheat') || input.includes('rice')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'I see you\'re interested in grains. Let me help you find the best quality grains. Please specify:',
        timestamp: new Date().toISOString(),
        options: ['Premium quality', 'Bulk order', 'Organic certified', 'Specific variety']
      };
      suggestions = ['Premium wheat with 98% quality score', 'Aged Basmati rice - 5 star rating', 'Organic millets from trusted sources'];
    }
    else if (input.includes('fruit') || input.includes('apple') || input.includes('mango')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Fresh fruits are in season! To help you find the best ones, please share:',
        timestamp: new Date().toISOString(),
        options: ['Seasonal recommendations', 'Organic only', 'Bulk purchase', 'Premium variety']
      };
      suggestions = ['Fresh organic apples - harvested 3 days ago', 'Seasonal mangoes with 95% ripeness accuracy', 'Mixed fruit baskets available'];
    }
    else if (input.includes('organic') || input.includes('chemical')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Great choice! I can help you find certified organic products. What type of organic produce are you looking for?',
        timestamp: new Date().toISOString(),
        options: ['Organic vegetables', 'Organic grains', 'Organic fruits', 'All organic']
      };
      suggestions = ['Certified organic wheat - 100% organic', 'Chemical-free vegetable pack', 'Organic certification verified products'];
    }
    else if (input.includes('price') || input.includes('budget') || input.includes('cost')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'I can help you find products within your budget. What is your preferred price range?',
        timestamp: new Date().toISOString(),
        options: ['Under ₹500', '₹500 - ₹1000', '₹1000 - ₹2000', 'Above ₹2000']
      };
      suggestions = ['Best value products under ₹500', 'Premium products in your budget', 'Bulk discounts available'];
    }
    else if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Hello! How can I assist you with your agricultural needs today?',
        timestamp: new Date().toISOString(),
        options: ['Find vegetables', 'Find grains', 'Check prices', 'Get recommendations']
      };
    }
    else if (input.includes('help') || input.includes('support')) {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'I\'m here to help! You can ask me about:',
        timestamp: new Date().toISOString(),
        options: ['Available products', 'Price trends', 'Quality information', 'Seasonal recommendations']
      };
    }
    else {
      response = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'I understand you\'re looking for agricultural products. To help you better, please tell me:',
        timestamp: new Date().toISOString(),
        options: ['What type of product?', 'Preferred quantity?', 'Quality requirements?', 'Delivery location?']
      };
    }

    // Add AI response
    setMessages(prev => [...prev, response]);

    // If there are suggestions, add them as a follow-up
    if (suggestions.length > 0) {
      setTimeout(() => {
        const suggestionMessage = {
          id: Date.now() + 2,
          type: 'bot',
          message: 'Based on your interest, here are some recommendations:',
          timestamp: new Date().toISOString(),
          suggestions: suggestions
        };
        setMessages(prev => [...prev, suggestionMessage]);
      }, 1000);
    }
  };

  const handleOptionClick = (option) => {
    // Add user's option selection as message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: option,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Generate response based on selected option
    setTimeout(() => {
      generateAIResponse(option);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    // Handle clicking on a suggestion card
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: `Tell me more about: ${suggestion}`,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Generate detailed response
    setTimeout(() => {
      const detailedResponse = {
        id: Date.now() + 1,
        type: 'bot',
        message: `I can help you with "${suggestion}". Here are the details:\n\n• Quality Score: 95%\n• Available Quantity: 500 kg\n• Price Range: ₹40-45/kg\n• Delivery: Within 24-48 hours\n• Certification: Verified Organic\n\nWould you like to proceed with this or explore other options?`,
        timestamp: new Date().toISOString(),
        options: ['Yes, proceed', 'Show more options', 'Compare prices', 'Check availability']
      };
      setMessages(prev => [...prev, detailedResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <SparklesIcon className="w-8 h-8 text-green-500 absolute top-6 left-1/2 transform -translate-x-1/2 animate-pulse" />
          </div>
          <p className="text-gray-600 text-lg">Initializing AI Assistant...</p>
          <p className="text-sm text-gray-500 mt-2">Preparing to understand your requirements</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI Assistant</h1>
            <p className="text-green-600 mt-2">Tell me your requirements, and I'll find the best matches for you</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowProfile(!showProfile)}
            className="mt-4 md:mt-0 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <UserIcon className="w-5 h-5 text-green-600" />
            <span className="text-gray-700">My Profile</span>
          </motion.button>
        </motion.div>

        {/* Main Chat Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Section - Takes 3/4 width */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-[calc(100vh-250px)] flex flex-col"
            >
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white font-semibold">AI Agricultural Assistant</h2>
                    <p className="text-green-100 text-sm">Online • Ready to help</p>
                  </div>
                </div>
              </div>

              {/* Messages Area - with scroll ref */}
              <div 
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50"
                style={{ scrollBehavior: 'smooth' }}
              >
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <div className={`flex-shrink-0 ${msg.type === 'user' ? 'ml-3' : 'mr-3'}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            msg.type === 'user' 
                              ? 'bg-gradient-to-r from-green-500 to-blue-500' 
                              : 'bg-gray-200'
                          }`}>
                            {msg.type === 'user' ? (
                              <UserIcon className="w-4 h-4 text-white" />
                            ) : (
                              <SparklesIcon className="w-4 h-4 text-green-600" />
                            )}
                          </div>
                        </div>

                        {/* Message Content */}
                        <div>
                          <div className={`rounded-2xl px-4 py-3 ${
                            msg.type === 'user'
                              ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white'
                              : 'bg-white border border-gray-200 text-gray-800'
                          }`}>
                            <p className="text-sm whitespace-pre-line">{msg.message}</p>
                          </div>
                          
                          {/* Options Buttons */}
                          {msg.options && msg.options.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {msg.options.map((option, idx) => (
                                <motion.button
                                  key={idx}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleOptionClick(option)}
                                  className="px-3 py-1.5 bg-white border border-green-200 text-green-700 rounded-lg text-xs font-medium hover:bg-green-50 transition-colors"
                                >
                                  {option}
                                </motion.button>
                              ))}
                            </div>
                          )}

                          {/* Suggestions Cards */}
                          {msg.suggestions && msg.suggestions.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                              {msg.suggestions.map((suggestion, idx) => (
                                <motion.div
                                  key={idx}
                                  whileHover={{ y: -2 }}
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:shadow-md transition-all"
                                >
                                  <p className="text-sm font-medium text-gray-800">{suggestion}</p>
                                  <p className="text-xs text-green-600 mt-1">Click for details →</p>
                                </motion.div>
                              ))}
                            </div>
                          )}

                          <p className="text-xs text-gray-500 mt-1 ml-1">{formatTime(msg.timestamp)}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <SparklesIcon className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* Invisible element for scroll target */}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area - Fixed with form to prevent default submission */}
              <form 
                onSubmit={handleSendMessage}
                className="p-4 bg-white border-t border-gray-200"
              >
                <div className="flex space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your requirements here..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    autoFocus
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={!inputMessage.trim()}
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Send</span>
                    <PaperAirplaneIcon className="w-5 h-5" />
                  </motion.button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Ask me about vegetables, grains, fruits, prices, quality, or anything related to fresh produce
                </p>
              </form>
            </motion.div>
          </div>

          {/* Side Panel - Takes 1/4 width */}
          <div className="lg:col-span-1 space-y-4">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-4 border border-gray-100"
            >
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <LightBulbIcon className="w-5 h-5 text-green-500 mr-2" />
                Quick Actions
              </h3>
              <div className="space-y-2">
                {['Find Vegetables', 'Check Grain Prices', 'Seasonal Fruits', 'Organic Options'].map((action, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ x: 5 }}
                    onClick={() => {
                      setInputMessage(action);
                      if (inputRef.current) {
                        inputRef.current.focus();
                      }
                    }}
                    className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-green-50 rounded-lg text-sm text-gray-700 hover:text-green-700 transition-colors"
                  >
                    {action}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl shadow-lg p-4 text-white"
            >
              <h3 className="font-semibold mb-3 flex items-center">
                <SparklesIcon className="w-5 h-5 mr-2" />
                Today's Insights
              </h3>
              <div className="space-y-3">
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs">🥬 Fresh vegetables arrive in 2 hours</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs">🌾 Wheat prices stable this week</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs">🍎 Apple season starting next week</p>
                </div>
              </div>
            </motion.div>

            {/* Sample Questions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-4 border border-gray-100"
            >
              <h3 className="font-semibold text-gray-800 mb-3">Try Asking</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p 
                  className="hover:text-green-600 cursor-pointer" 
                  onClick={() => {
                    setInputMessage("Show me organic vegetables");
                    if (inputRef.current) {
                      inputRef.current.focus();
                    }
                  }}
                >
                  "Show me organic vegetables"
                </p>
                <p 
                  className="hover:text-green-600 cursor-pointer" 
                  onClick={() => {
                    setInputMessage("What's the price of wheat?");
                    if (inputRef.current) {
                      inputRef.current.focus();
                    }
                  }}
                >
                  "What's the price of wheat?"
                </p>
                <p 
                  className="hover:text-green-600 cursor-pointer" 
                  onClick={() => {
                    setInputMessage("Best quality rice available");
                    if (inputRef.current) {
                      inputRef.current.focus();
                    }
                  }}
                >
                  "Best quality rice available"
                </p>
                <p 
                  className="hover:text-green-600 cursor-pointer" 
                  onClick={() => {
                    setInputMessage("Seasonal fruits this month");
                    if (inputRef.current) {
                      inputRef.current.focus();
                    }
                  }}
                >
                  "Seasonal fruits this month"
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Profile Modal */}
        <AnimatePresence>
          {showProfile && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowProfile(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">Your Profile</h3>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                      <UserIcon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{userProfile.name}</h4>
                      <p className="text-sm text-gray-600">Customer since 2024</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Preferences</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {['Organic', 'Fresh', 'Local'].map((pref, idx) => (
                          <span key={idx} className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs">
                            {pref}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Location</label>
                      <p className="text-gray-900">Mumbai, Maharashtra</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Preferred Budget</label>
                      <p className="text-gray-900">₹500 - ₹2000 per order</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Dietary Preferences</label>
                      <p className="text-gray-900">Vegetarian, Organic</p>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => setShowProfile(false)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CustomerDashboard;