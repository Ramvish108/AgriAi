import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  UserIcon, 
  ShoppingCartIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  BellIcon,
  PencilSquareIcon,
  BuildingOfficeIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import useAuthStore from '../Store/authStore';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const handleEditProfile = () => {
    setIsOpen(false);
    // Navigate to profile page (which already handles role-based routing)
    navigate('/profile');
  };

  const handleDashboard = () => {
    setIsOpen(false);
    // Navigate to role-specific dashboard
    if (user?.role === 'farmer') {
      navigate('/farmer/dashboard');
    } else if (user?.role === 'customer') {
      navigate('/customer/dashboard');
    } else if (user?.role === 'admin') {
      navigate('/admin/dashboard');
    }
  };

  const navLinks = [
    { path: '/', icon: HomeIcon, label: 'Home', roles: ['farmer', 'customer', 'admin'] },
    { path: '/farmer/dashboard', icon: ChartBarIcon, label: 'Dashboard', roles: ['farmer'] },
    { path: '/customer/dashboard', icon: ShoppingCartIcon, label: 'Market', roles: ['customer'] },
    { path: '/admin/dashboard', icon: BuildingOfficeIcon, label: 'Admin', roles: ['admin'] },
  ];

  const filteredLinks = navLinks.filter(link => 
    !user || link.roles.includes(user.role)
  );

  // Get role-specific dashboard label
  const getDashboardLabel = () => {
    if (!user) return 'Dashboard';
    switch(user.role) {
      case 'farmer': return 'Farmer Dashboard';
      case 'customer': return 'Customer Dashboard';
      case 'admin': return 'Admin Dashboard';
      default: return 'Dashboard';
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
            : 'bg-gradient-to-r from-green-600 via-green-500 to-blue-500 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-xl">AG</span>
                </div>
                <span className={`font-bold text-xl ${
                  scrolled ? 'text-gray-800' : 'text-white'
                }`}>
                  AgroAI
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {isAuthenticated && filteredLinks.map((link) => (
                <motion.div
                  key={link.path}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center space-x-1 transition-all duration-300 px-3 py-2 rounded-lg ${
                      location.pathname === link.path
                        ? scrolled
                          ? 'text-green-600 font-semibold bg-green-50'
                          : 'text-white font-semibold bg-white/20'
                        : scrolled
                        ? 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <link.icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Right side - User menu & Notifications */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`relative p-2 rounded-full transition-colors duration-300 ${
                      scrolled 
                        ? 'hover:bg-green-50 text-gray-600' 
                        : 'hover:bg-white/20 text-white'
                    }`}
                  >
                    <BellIcon className="w-6 h-6" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                  </motion.button>

                  {/* User Menu */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-2 cursor-pointer"
                    onClick={() => navigate('/profile')}
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-white font-semibold">
                        {user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <span className={`font-medium ${
                      scrolled ? 'text-gray-700' : 'text-white'
                    }`}>
                      {user?.name?.split(' ')[0] || 'User'}
                    </span>
                  </motion.div>

                  {/* Logout */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleLogout}
                    className={`p-2 rounded-full transition-colors duration-300 ${
                      scrolled 
                        ? 'hover:bg-red-50 text-gray-600 hover:text-red-600' 
                        : 'hover:bg-white/20 text-white'
                    }`}
                  >
                    <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  </motion.button>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/login')}
                  className="px-6 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-all duration-300 shadow-md hover:shadow-lg font-semibold"
                >
                  Login
                </motion.button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg transition-colors duration-300 ${
                  scrolled 
                    ? 'hover:bg-green-50 text-gray-700' 
                    : 'hover:bg-white/20 text-white'
                }`}
              >
                {isOpen ? (
                  <XMarkIcon className="w-6 h-6" />
                ) : (
                  <Bars3Icon className="w-6 h-6" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation - Slide from Right */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            />
            
            {/* Sidebar Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-72 bg-white shadow-2xl z-50 md:hidden overflow-y-auto"
            >
              {/* Mobile Menu Header */}
              <div className="bg-gradient-to-r from-green-600 to-blue-600 p-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-green-600 font-bold text-lg">AG</span>
                    </div>
                    <span className="text-white font-semibold text-lg">AgroAI</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5 text-white" />
                  </button>
                </div>
                
                {/* User Info in Mobile Menu */}
                {isAuthenticated && user && (
                  <div className="mt-5 flex items-center space-x-3">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white/30">
                      <span className="text-green-600 font-bold text-xl">
                        {user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{user.name || 'User'}</p>
                      <p className="text-white/80 text-xs capitalize flex items-center mt-1">
                        <SparklesIcon className="w-3 h-3 mr-1" />
                        {user.role}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Links */}
              <div className="p-4">
                {isAuthenticated && (
                  <>
                    {/* Main Navigation */}
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">Main Menu</p>
                      {filteredLinks.map((link) => (
                        <motion.div
                          key={link.path}
                          whileHover={{ x: 5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-xl mb-1 transition-all duration-300 ${
                              location.pathname === link.path
                                ? 'bg-gradient-to-r from-green-50 to-blue-50 text-green-600 border-l-4 border-green-600'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'
                            }`}
                          >
                            <link.icon className={`w-5 h-5 ${
                              location.pathname === link.path ? 'text-green-600' : 'text-gray-400'
                            }`} />
                            <span className="font-medium">{link.label}</span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>

                    {/* Account Section */}
                    <div className="mt-6">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">Account</p>
                      
                      {/* Edit Profile - Opens in main page */}
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <button
                          onClick={handleEditProfile}
                          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-600 transition-all duration-300"
                        >
                          <PencilSquareIcon className="w-5 h-5 text-gray-400" />
                          <span className="font-medium">Edit Profile</span>
                        </button>
                      </motion.div>

                      {/* Dashboard (replaces Settings) */}
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <button
                          onClick={handleDashboard}
                          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-600 transition-all duration-300"
                        >
                          <ChartBarIcon className="w-5 h-5 text-gray-400" />
                          <span className="font-medium">{getDashboardLabel()}</span>
                        </button>
                      </motion.div>

                      {/* Notifications */}
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 cursor-pointer"
                        onClick={() => {
                          // Handle notifications
                          setIsOpen(false);
                        }}
                      >
                      </motion.div>
                    </div>

                    {/* Support Section */}
                    <div className="mt-6">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">Support</p>
                      
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 cursor-pointer"
                        onClick={() => {
                          navigate('/help');
                          setIsOpen(false);
                        }}
                      >
                        <Cog6ToothIcon className="w-5 h-5 text-gray-400" />
                        <span className="font-medium">Help & Support</span>
                      </motion.div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-4"></div>

                    {/* Logout */}
                    <motion.button
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleLogout}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 w-full transition-all duration-300"
                    >
                      <ArrowRightOnRectangleIcon className="w-5 h-5" />
                      <span className="font-medium">Logout</span>
                    </motion.button>
                  </>
                )}

                {/* Non-authenticated view */}
                {!isAuthenticated && (
                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsOpen(false);
                        navigate('/');
                      }}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-600 w-full"
                    >
                      <HomeIcon className="w-5 h-5 text-gray-400" />
                      <span className="font-medium">Home</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsOpen(false);
                        navigate('/login');
                      }}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-600 w-full"
                    >
                      <UserIcon className="w-5 h-5 text-gray-400" />
                      <span className="font-medium">Login</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsOpen(false);
                        navigate('/register');
                      }}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-gradient-to-r from-green-600 to-blue-600 text-white w-full mt-4"
                    >
                      <SparklesIcon className="w-5 h-5" />
                      <span className="font-medium">Sign Up</span>
                    </motion.button>
                  </div>
                )}
              </div>

              {/* Footer Note */}
              {isAuthenticated && (
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-xs text-center text-gray-500">
                    AgroAI v1.0 • Farming Smarter
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;