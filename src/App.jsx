import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AIRecommendations from './pages/AIRecommendations';

// Profile Pages
import FarmerProfile from './pages/FarmerProfile';
import CustomerProfile from './pages/CustomerProfile';

// Farmer Pages
import FarmerDashboard from './pages/FarmerDashboard';
import MyCrops from './pages/farmer/MyCrops';
import AddCrop from './pages/farmer/AddCrop';
import MyInventory from './pages/farmer/MyInventory';
import Orders from './pages/farmer/Orders';

// Customer Pages
import CustomerDashboard from './pages/CustomerDashboard';
import Requirements from './pages/customer/Requirements';
import PlaceOrder from './pages/customer/PlaceOrder';
import Warehouses from './pages/customer/Warehouses';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import Users from './pages/admin/Users';
import Analytics from './pages/admin/Analytics';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';

// Store
import useAuthStore from './Store/authStore'; // Note: lowercase 'store' (fix import path)

// Styles


import HelpCenter from './pages/support/HelpCenter';
import TermsOfService from './pages/support/TermsOfServices';
import PrivacyPolicy from './pages/support/PrivacyPolicy';
import CookiePolicy from './pages/support/CookiePolicy';
import ReportIssue from './pages/support/ReportIssue';
import SiteMap from './pages/support/SiteMap';
import Disclaimer from './pages/support/Disclaimer';
import './styles/tailwind.css';

const queryClient = new QueryClient();

function App() {
  const { isAuthenticated, user } = useAuthStore();

  // Helper function to get user role
  const getUserRole = () => {
    if (user) return user.role;
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        return JSON.parse(storedUser).role;
      }
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
    }
    return null;
  };

  const userRole = getUserRole();

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex flex-col">
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              {/* ========== PUBLIC ROUTES ========== */}
              {/* Home Page - ALWAYS accessible to everyone */}
              <Route path="/" element={<HomePage />} />

              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/login/farmer" element={<LoginPage />} />
              <Route path="/login/customer" element={<LoginPage />} />
              <Route path="/admin-login" element={<AdminLoginPage />} />
              <Route path="/agroai/admin" element={<AdminLoginPage />} />

              {/* Registration Routes - Redirect to login */}
              <Route path="/register" element={<Navigate to="/login" replace />} />
              <Route path="/register/farmer" element={<Navigate to="/login" replace />} />
              <Route path="/register/customer" element={<Navigate to="/login" replace />} />

              {/* ========== PROTECTED ROUTES ========== */}

              {/* Profile Routes - Role Based */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    {user?.role === 'farmer' ? (
                      <FarmerProfile />
                    ) : user?.role === 'customer' ? (
                      <CustomerProfile />
                    ) : user?.role === 'admin' ? (
                      <div>Admin Profile (Coming Soon)</div>
                    ) : (
                      <Navigate to="/login" replace />
                    )}
                  </ProtectedRoute>
                }
              />

              {/* Role-specific profile routes */}
              <Route
                path="/profile/farmer"
                element={
                  <ProtectedRoute allowedRoles={['farmer']}>
                    <FarmerProfile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile/customer"
                element={
                  <ProtectedRoute allowedRoles={['customer']}>
                    <CustomerProfile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <div className="pt-20 text-center">
                      <h1 className="text-2xl font-bold">Admin Profile</h1>
                      <p className="text-gray-600 mt-2">Coming soon...</p>
                    </div>
                  </ProtectedRoute>
                }
              />

              {/* AI Recommendations */}
              <Route
                path="/ai-recommendations"
                element={
                  <ProtectedRoute>
                    <AIRecommendations />
                  </ProtectedRoute>
                }
              />

              {/* ========== FARMER ROUTES ========== */}
              <Route path="/farmer">
                <Route index element={<Navigate to="/farmer/dashboard" replace />} />
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <FarmerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="crops"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <MyCrops />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="crops/add"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <AddCrop />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="inventory"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <MyInventory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="orders"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <Orders />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <FarmerProfile />
                    </ProtectedRoute>
                  }
                />
              </Route>

              {/* ========== CUSTOMER ROUTES ========== */}
              <Route path="/customer">
                <Route index element={<Navigate to="/customer/dashboard" replace />} />
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <CustomerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="requirements"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <Requirements />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="place-order"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <PlaceOrder />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="warehouses"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <Warehouses />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <CustomerProfile />
                    </ProtectedRoute>
                  }
                />
              </Route>

              {/* ========== ADMIN ROUTES ========== */}
              <Route path="/admin">
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="users"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Users />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="analytics"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Analytics />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <div className="pt-20 text-center">
                        <h1 className="text-2xl font-bold">Admin Profile</h1>
                        <p className="text-gray-600 mt-2">Coming soon...</p>
                      </div>
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="/help" element={<HelpCenter />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/report" element={<ReportIssue />} />
              <Route path="/sitemap" element={<SiteMap />} />
              <Route path="/disclaimer" element={<Disclaimer />} />

              {/* Optional: Dashboard redirect for convenience */}
              <Route
                path="/dashboard"
                element={
                  isAuthenticated ? (
                    <Navigate to={
                      user?.role === 'farmer'
                        ? '/farmer/dashboard'
                        : user?.role === 'customer'
                          ? '/customer/dashboard'
                          : '/admin/dashboard'
                    } replace />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                }
              />

              {/* Catch all unmatched routes - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
                style: {
                  background: '#22c55e',
                  color: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
                style: {
                  background: '#ef4444',
                  color: '#fff',
                },
              },
            }}
          />

          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;