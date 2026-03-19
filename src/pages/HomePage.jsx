import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  SparklesIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  UserGroupIcon,
  BeakerIcon,
  CloudIcon,
  CurrencyRupeeIcon,
  TruckIcon,
  ShoppingCartIcon,
  AcademicCapIcon,
  ArrowTrendingUpIcon,
  CheckBadgeIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import useAuthStore from '../Store/authStore'; // Make sure this path is correct

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore(); // <-- Make sure logout is destructured here
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFarmerClick = () => {
    if (isAuthenticated) {
      if (user?.role === 'farmer') {
        navigate('/farmer/dashboard');
      } else if (user?.role === 'customer') {
        toast((t) => (
          <div className="flex flex-col items-center p-2">
            <p className="text-sm mb-3">You are logged in as a customer. To access farmer features, you need to:</p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  logout(); // <-- Now logout is defined
                  navigate('/login/farmer');
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
              >
                Login as Farmer
              </button>
              <button
                onClick={() => toast.dismiss(t.id)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        ), {
          duration: 5000,
          position: 'top-center',
        });
      }
    } else {
      navigate('/login/farmer');
    }
  };

  const handleCustomerClick = () => {
    if (isAuthenticated) {
      if (user?.role === 'customer') {
        navigate('/customer/dashboard');
      } else if (user?.role === 'farmer') {
        toast((t) => (
          <div className="flex flex-col items-center p-2">
            <p className="text-sm mb-3">You are logged in as a farmer. To access customer features, you need to:</p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  logout(); // <-- Now logout is defined
                  navigate('/login/customer');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
              >
                Login as Customer
              </button>
              <button
                onClick={() => toast.dismiss(t.id)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        ), {
          duration: 5000,
          position: 'top-center',
        });
      }
    } else {
      navigate('/login/customer');
    }
  };

  // ... rest of your component code
  // Handler for Get Started button
  const handleGetStarted = () => {
    if (isAuthenticated) {
      // If logged in, go to appropriate dashboard
      if (user?.role === 'farmer') {
        navigate('/farmer/dashboard');
      } else if (user?.role === 'customer') {
        navigate('/customer/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      // If not logged in, go to login
      navigate('/login');
    }
  };

  const features = [
    {
      icon: SparklesIcon,
      title: 'AI-Powered Recommendations',
      description: 'Smart algorithms analyze market trends, weather patterns, and soil conditions to provide personalized farming insights.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: ChartBarIcon,
      title: 'Price Prediction',
      description: 'Get accurate price forecasts for your crops based on historical data, demand-supply analysis, and market trends.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: CloudIcon,
      title: 'Weather Intelligence',
      description: 'Hyper-local weather forecasts and alerts to help you plan planting, irrigation, and harvesting optimally.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BeakerIcon,
      title: 'Soil Health Monitoring',
      description: 'AI-driven soil analysis recommendations for optimal crop selection and nutrient management.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: UserGroupIcon,
      title: 'Direct Farmer-Customer Connect',
      description: 'Bypass middlemen with our AI-matched platform connecting farmers directly with buyers.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Quality Assurance',
      description: 'Blockchain-based traceability and AI-verified quality scores for complete transparency.',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const benefits = [
    {
      icon: CurrencyRupeeIcon,
      title: '30% Higher Profits',
      description: 'Farmers earn more by eliminating intermediaries and getting fair prices.'
    },
    {
      icon: ShoppingCartIcon,
      title: 'Fresh Produce',
      description: 'Customers get farm-fresh products directly from source within 24-48 hours.'
    },
    {
      icon: TruckIcon,
      title: 'Reduced Wastage',
      description: 'AI demand prediction reduces post-harvest losses by up to 40%.'
    },
    {
      icon: HeartIcon,
      title: 'Sustainable Farming',
      description: 'Promoting eco-friendly practices and organic farming methods.'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Registered Farmers', icon: UserGroupIcon },
    { value: '50,000+', label: 'Happy Customers', icon: HeartIcon },
    { value: '2.5M kg', label: 'Produce Sold', icon: ShoppingCartIcon },
    { value: '95%', label: 'Satisfaction Rate', icon: StarIcon }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Farmer, Pune',
      content: 'AgroAI transformed my farming. The price predictions helped me sell wheat at 40% higher price than local mandi.',
      rating: 5,
      image: null
    },
    {
      name: 'Priya Sharma',
      role: 'Customer, Mumbai',
      content: 'Finally getting fresh organic vegetables directly from farms. The quality is exceptional and prices are reasonable.',
      rating: 5,
      image: null
    },
    {
      name: 'Suresh Patil',
      role: 'Farmer, Nagpur',
      content: 'The soil health recommendations increased my crop yield by 60%. Best decision to join AgroAI.',
      rating: 5,
      image: null
    }
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Sign Up & Profile',
      description: 'Create your account as a farmer or customer. Complete your profile with preferences.',
      icon: UserGroupIcon
    },
    {
      step: 2,
      title: 'AI Analysis',
      description: 'Our AI analyzes market trends, weather, soil data, and your preferences for smart matching.',
      icon: SparklesIcon
    },
    {
      step: 3,
      title: 'Smart Recommendations',
      description: 'Get personalized crop advice, price predictions, and buyer/seller matches.',
      icon: ChartBarIcon
    },
    {
      step: 4,
      title: 'Connect & Trade',
      description: 'Directly connect with matched partners and complete transactions seamlessly.',
      icon: ShoppingCartIcon
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section with Parallax */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          />
          <motion.div 
            animate={{ 
              x: [0, -100, 0],
              y: [0, 80, 0],
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute top-40 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          />
          <motion.div 
            animate={{ 
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute bottom-20 left-1/3 w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          />
        </div>

        {/* Hero Content */}
        <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-600 text-sm font-semibold mb-6">
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  AI-Powered Agricultural Platform
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
              >
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Revolutionizing
                </span>
                <br />
                <span>Agriculture with AI</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto"
              >
                Connect farmers directly with customers through intelligent matching, 
                price prediction, and quality assurance powered by advanced AI algorithms.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
              >
                {/* Farmer Button with Smart Redirect */}
                {/* Farmer Button with Smart Redirect */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleFarmerClick}
                  className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                >
                  {isAuthenticated && user?.role === 'farmer' 
                    ? 'Go to Farmer Dashboard' 
                    : isAuthenticated && user?.role === 'customer'
                    ? 'Switch to Farmer Account'
                    : 'Join as Farmer'}
                </motion.button>

{/* Customer Button with Smart Redirect */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCustomerClick}
                  className="px-8 py-4 bg-white text-gray-800 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-500 w-full sm:w-auto"
                >
                  {isAuthenticated && user?.role === 'customer'
                    ? 'Go to Customer Dashboard'
                    : isAuthenticated && user?.role === 'farmer'
                    ? 'Switch to Customer Account'
                    : 'Join as Customer'}
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <div className="p-3 bg-white rounded-xl shadow-md">
                        <stat.icon className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How AgroAI <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Transforms</span> Agriculture
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform provides intelligent solutions for farmers and customers alike
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Features Section CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">
              {isAuthenticated 
                ? 'Continue your journey with AgroAI' 
                : 'Ready to experience the future of agriculture?'}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleFarmerClick}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                {isAuthenticated && user?.role === 'farmer' ? 'Dashboard' : 'Join as Farmer'}
              </button>
              <button
                onClick={handleCustomerClick}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                {isAuthenticated && user?.role === 'customer' ? 'Dashboard' : 'Join as Customer'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four simple steps to revolutionize your farming experience
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-300 to-blue-300 transform -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {howItWorks.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg text-center relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                      {step.step}
                    </div>
                    <step.icon className="w-10 h-10 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* How It Works CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
              <button
                onClick={handleFarmerClick}
                className="px-6 py-2 text-sm font-medium rounded-md bg-gradient-to-r from-green-600 to-blue-600 text-white"
              >
                I'm a Farmer
              </button>
              <button
                onClick={handleCustomerClick}
                className="px-6 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-50"
              >
                I'm a Customer
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Banner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 lg:p-16">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl lg:text-4xl font-bold text-white mb-6"
                >
                  Why Choose AgroAI?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-white/90 text-lg mb-8"
                >
                  Join thousands of farmers and customers who have transformed their agricultural experience with our AI-powered platform.
                </motion.p>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="p-2 bg-white/20 rounded-lg">
                        <benefit.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{benefit.title}</h4>
                        <p className="text-white/80 text-sm">{benefit.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 flex space-x-4"
                >
                  <button
                    onClick={handleFarmerClick}
                    className="px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    {isAuthenticated && user?.role === 'farmer' ? 'Dashboard' : 'Join as Farmer'}
                  </button>
                  <button
                    onClick={handleCustomerClick}
                    className="px-6 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors"
                  >
                    {isAuthenticated && user?.role === 'customer' ? 'Dashboard' : 'Join as Customer'}
                  </button>
                </motion.div>
              </div>
              
              <div className="relative hidden lg:block">
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute top-1/2 transform -translate-y-1/2 right-12"
                >
                  <div className="w-80 h-80 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <SparklesIcon className="w-20 h-20 text-white mx-auto mb-4" />
                      <p className="text-white font-bold text-2xl">AI Powered</p>
                      <p className="text-white/80">Smart Agriculture</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Users</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from farmers and customers who have experienced the AgroAI difference
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Transform</span> Your Agricultural Experience?
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              {isAuthenticated 
                ? 'Continue your journey with AgroAI and explore all features' 
                : 'Join AgroAI today and be part of the agricultural revolution powered by artificial intelligence.'}
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                {isAuthenticated ? 'Go to Dashboard' : 'Get Started Now'}
              </button>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-gray-800 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-500 w-full sm:w-auto"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>

            {/* User Status Message */}
            {isAuthenticated && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-sm text-gray-500"
              >
                Logged in as {user?.role} • 
                <button 
                  onClick={() => navigate(`/${user?.role}/dashboard`)}
                  className="text-green-600 hover:underline ml-1"
                >
                  Go to your dashboard
                </button>
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;