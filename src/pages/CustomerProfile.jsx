import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserIcon, 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  BuildingOfficeIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  PencilIcon,
  CameraIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ArrowUpTrayIcon,
  EyeIcon,
  TrashIcon,
  GlobeAltIcon,
  CalendarIcon,
  ChartBarIcon,
  ShoppingBagIcon,
  CurrencyRupeeIcon,
  BriefcaseIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';
import useAuthStore from '../Store/authStore';

const CustomerProfile = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [selectedDocType, setSelectedDocType] = useState(null);
  const [profileCompletion, setProfileCompletion] = useState(0);
  
  // Customer Profile Data - Merchant focused
  const [customerData, setCustomerData] = useState({
    // Personal Info
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    whatsapp: '',
    alternatePhone: '',
    
    // Professional Info - Merchant by default
    designation: 'Merchant',
    companyName: '',
    businessType: 'Exporter',
    yearsInBusiness: '',
    
    // Business Details
    gstin: '',
    panNumber: '',
    iecCode: '', // Import-Export Code
    annualTurnover: '',
    employeeCount: '',
    website: '',
    
    // Address
    address: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    
    // Export Specific Details
    exportDetails: {
      countries: [],
      preferredCurrencies: ['USD', 'INR'],
      shippingTerms: ['FOB', 'CIF', 'EXW'],
      portOfLoading: '',
      insurancePreference: true,
      certifications: []
    },
    
    // Bank Details
    bankDetails: {
      accountName: '',
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      branchName: '',
      swiftCode: '',
      accountType: 'Current'
    },
    
    // Preferences
    preferences: {
      preferredProducts: [],
      qualityRequirement: 'Premium',
      deliveryFrequency: 'Weekly',
      minOrderValue: '',
      maxOrderValue: '',
      paymentTerms: 'Letter of Credit'
    },
    
    // Stats
    stats: {
      totalOrders: 0,
      successfulOrders: 0,
      totalValue: '₹0',
      avgOrderValue: '₹0',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      rating: 0,
      verifiedBadges: []
    }
  });

  // Document state
  const [documents, setDocuments] = useState({
    gst: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    pan: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    iec: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false }, // Import-Export Code
    addressProof: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    bankProof: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    companyRegistration: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false }
  });

  // Upload progress state
  const [uploadProgress, setUploadProgress] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Calculate profile completion
  useEffect(() => {
    calculateProfileCompletion();
  }, [customerData, documents]);

  const calculateProfileCompletion = () => {
    let totalFields = 0;
    let filledFields = 0;

    // Personal Info (5 fields)
    const personalFields = ['name', 'email', 'phone', 'whatsapp', 'designation'];
    personalFields.forEach(field => {
      totalFields++;
      if (customerData[field] && customerData[field].toString().trim() !== '') filledFields++;
    });

    // Business Info (8 fields)
    const businessFields = ['companyName', 'businessType', 'gstin', 'panNumber', 'iecCode', 'annualTurnover', 'yearsInBusiness', 'website'];
    businessFields.forEach(field => {
      totalFields++;
      if (customerData[field] && customerData[field].toString().trim() !== '') filledFields++;
    });

    // Address (6 fields)
    const addressFields = ['line1', 'city', 'state', 'pincode', 'country'];
    addressFields.forEach(field => {
      totalFields++;
      if (customerData.address[field] && customerData.address[field].toString().trim() !== '') filledFields++;
    });

    // Bank Details (6 fields)
    const bankFields = ['accountName', 'accountNumber', 'ifscCode', 'bankName', 'swiftCode'];
    bankFields.forEach(field => {
      totalFields++;
      if (customerData.bankDetails[field] && customerData.bankDetails[field].toString().trim() !== '') filledFields++;
    });

    // Export Details (3 main fields)
    if (customerData.exportDetails.countries.length > 0) filledFields++;
    totalFields++;
    if (customerData.exportDetails.portOfLoading) filledFields++;
    totalFields++;
    if (customerData.exportDetails.certifications.length > 0) filledFields++;
    totalFields++;

    // Documents (6 documents)
    Object.values(documents).forEach(doc => {
      totalFields++;
      if (doc.status === 'uploaded' || doc.verified) filledFields++;
    });

    // Preferences (4 fields)
    const prefFields = ['qualityRequirement', 'deliveryFrequency', 'minOrderValue', 'paymentTerms'];
    prefFields.forEach(field => {
      totalFields++;
      if (customerData.preferences[field] && customerData.preferences[field].toString().trim() !== '') filledFields++;
    });

    const percentage = Math.round((filledFields / totalFields) * 100);
    setProfileCompletion(percentage);
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setCustomerData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else if (name.includes('bankDetails.')) {
      const field = name.split('.')[1];
      setCustomerData(prev => ({
        ...prev,
        bankDetails: {
          ...prev.bankDetails,
          [field]: value
        }
      }));
    } else if (name.includes('exportDetails.')) {
      const field = name.split('.')[1];
      setCustomerData(prev => ({
        ...prev,
        exportDetails: {
          ...prev.exportDetails,
          [field]: value
        }
      }));
    } else {
      setCustomerData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle array inputs (countries, certifications)
  const handleArrayInput = (e, field) => {
    const value = e.target.value.split(',').map(item => item.trim());
    setCustomerData(prev => ({
      ...prev,
      exportDetails: {
        ...prev.exportDetails,
        [field]: value
      }
    }));
  };

  // Handle preferences array
  const handlePreferencesChange = (e) => {
    const value = e.target.value.split(',').map(item => item.trim());
    setCustomerData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        preferredProducts: value
      }
    }));
  };

  // Handle document upload
  const handleDocumentUpload = (docType, file) => {
    if (!file) return;

    setUploadProgress(prev => ({ ...prev, [docType]: 0 }));
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const newProgress = (prev[docType] || 0) + 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          
          setDocuments(prev => ({
            ...prev,
            [docType]: {
              file: file,
              name: file.name,
              status: 'uploaded',
              uploadedAt: new Date().toLocaleString(),
              verified: false
            }
          }));
          
          return { ...prev, [docType]: 100 };
        }
        return { ...prev, [docType]: newProgress };
      });
    }, 200);
  };

  // Handle document removal
  const handleRemoveDocument = (docType) => {
    setDocuments(prev => ({
      ...prev,
      [docType]: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false }
    }));
    setUploadProgress(prev => ({ ...prev, [docType]: 0 }));
  };

  // Handle save
  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setIsEditing(false);
      
      // Hide success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1500);
  };

  // Get document status icon
  const getDocumentStatusIcon = (doc) => {
    if (doc.verified) return <CheckCircleSolid className="w-5 h-5 text-green-500" />;
    if (doc.status === 'uploaded') return <ClockIcon className="w-5 h-5 text-yellow-500" />;
    return <ExclamationCircleIcon className="w-5 h-5 text-gray-400" />;
  };

  // Get document status text
  const getDocumentStatusText = (doc) => {
    if (doc.verified) return 'Verified';
    if (doc.status === 'uploaded') return 'Pending';
    return 'Required';
  };

  // Get progress color
  const getProgressColor = () => {
    if (profileCompletion >= 80) return 'from-green-500 to-emerald-500';
    if (profileCompletion >= 50) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  // Get emoji based on progress
  const getProgressEmoji = () => {
    if (profileCompletion >= 80) return '🌟';
    if (profileCompletion >= 50) return '📈';
    return '📝';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Success Toast */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-24 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2"
            >
              <CheckCircleSolid className="w-5 h-5" />
              <span>Profile updated successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              {/* Avatar with animated ring */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative"
              >
                <motion.div
                  animate={{ rotate: isEditing ? 360 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-lg flex items-center justify-center"
                >
                  <span className="text-white text-3xl md:text-4xl font-bold">
                    {customerData.name ? customerData.name.charAt(0).toUpperCase() : 'M'}
                  </span>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <CameraIcon className="w-4 h-4 text-gray-600" />
                </motion.button>
              </motion.div>

              {/* Basic Info */}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {customerData.name || 'Merchant Name'}
                </h1>
                <p className="text-gray-600 flex items-center mt-1 text-sm md:text-base">
                  <BriefcaseIcon className="w-4 h-4 mr-1" />
                  {customerData.designation || 'Merchant'} 
                  {customerData.companyName && ` at ${customerData.companyName}`}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium flex items-center">
                    <StarIcon className="w-3 h-3 mr-1" />
                    {customerData.businessType || 'Exporter'}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center">
                    <CalendarIcon className="w-3 h-3 mr-1" />
                    Since {customerData.stats.memberSince}
                  </span>
                </div>
              </div>
            </div>

            {/* Edit/Save Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              disabled={isSaving}
              className={`mt-4 md:mt-0 px-6 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all flex items-center space-x-2 ${
                isEditing 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                  : 'bg-white text-blue-600 border border-blue-200'
              }`}
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : isEditing ? (
                <>
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              ) : (
                <>
                  <PencilIcon className="w-4 h-4" />
                  <span>Edit Profile</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Profile Completion Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-white rounded-xl shadow-md p-5 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-3 mb-3 md:mb-0">
              <div className="text-3xl">{getProgressEmoji()}</div>
              <div>
                <h3 className="font-semibold text-gray-900">Profile Completion</h3>
                <p className="text-xs text-gray-600">
                  {profileCompletion >= 80 
                    ? 'Excellent! Your profile is complete' 
                    : profileCompletion >= 50 
                    ? 'Good progress! Keep going' 
                    : 'Complete your profile to unlock all features'}
                </p>
              </div>
            </div>
            <div className="w-full md:w-64">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Completion</span>
                <span className={`text-xs font-bold ${
                  profileCompletion >= 80 ? 'text-green-500' : 
                  profileCompletion >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`}>{profileCompletion}%</span>
              </div>
              <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${profileCompletion}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${getProgressColor()}`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-2 pb-2">
            {[
              { id: 'personal', label: 'Personal', icon: UserIcon },
              { id: 'business', label: 'Business', icon: BuildingOfficeIcon },
              { id: 'export', label: 'Export', icon: GlobeAltIcon },
              { id: 'banking', label: 'Banking', icon: BanknotesIcon },
              { id: 'documents', label: 'Documents', icon: DocumentTextIcon },
              { id: 'preferences', label: 'Preferences', icon: ShoppingBagIcon }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              {/* Personal Tab */}
              {activeTab === 'personal' && (
                <motion.div
                  key="personal"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <UserIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Full Name"
                      name="name"
                      value={customerData.name}
                      onChange={handleInputChange}
                      icon={UserIcon}
                      placeholder="Enter your full name"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Email"
                      name="email"
                      type="email"
                      value={customerData.email}
                      onChange={handleInputChange}
                      icon={EnvelopeIcon}
                      placeholder="Enter your email"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Phone Number"
                      name="phone"
                      value={customerData.phone}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="Enter phone number"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="WhatsApp Number"
                      name="whatsapp"
                      value={customerData.whatsapp}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="WhatsApp number"
                      editing={isEditing}
                    />
                    <InputField
                      label="Alternate Phone"
                      name="alternatePhone"
                      value={customerData.alternatePhone}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="Alternate number"
                      editing={isEditing}
                    />
                    <InputField
                      label="Designation"
                      name="designation"
                      value={customerData.designation}
                      onChange={handleInputChange}
                      icon={BriefcaseIcon}
                      placeholder="e.g., Merchant, Exporter"
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}

              {/* Business Tab */}
              {activeTab === 'business' && (
                <motion.div
                  key="business"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <BuildingOfficeIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Business Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Company Name"
                      name="companyName"
                      value={customerData.companyName}
                      onChange={handleInputChange}
                      icon={BuildingOfficeIcon}
                      placeholder="Enter company name"
                      editing={isEditing}
                    />
                    <SelectField
                      label="Business Type"
                      name="businessType"
                      value={customerData.businessType}
                      onChange={handleInputChange}
                      options={['Exporter', 'Importer', 'Trader', 'Manufacturer', 'Wholesaler']}
                      editing={isEditing}
                    />
                    <InputField
                      label="GSTIN"
                      name="gstin"
                      value={customerData.gstin}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="22AAAAA0000A1Z5"
                      editing={isEditing}
                    />
                    <InputField
                      label="PAN Number"
                      name="panNumber"
                      value={customerData.panNumber}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="ABCDE1234F"
                      editing={isEditing}
                    />
                    <InputField
                      label="IEC Code"
                      name="iecCode"
                      value={customerData.iecCode}
                      onChange={handleInputChange}
                      icon={GlobeAltIcon}
                      placeholder="Import-Export Code"
                      editing={isEditing}
                    />
                    <SelectField
                      label="Years in Business"
                      name="yearsInBusiness"
                      value={customerData.yearsInBusiness}
                      onChange={handleInputChange}
                      options={['Less than 1 year', '1-3 years', '3-5 years', '5-10 years', '10+ years']}
                      editing={isEditing}
                    />
                    <SelectField
                      label="Annual Turnover"
                      name="annualTurnover"
                      value={customerData.annualTurnover}
                      onChange={handleInputChange}
                      options={['Under ₹1 Cr', '₹1-5 Cr', '₹5-10 Cr', '₹10-25 Cr', '₹25-50 Cr', 'Above ₹50 Cr']}
                      editing={isEditing}
                    />
                    <SelectField
                      label="Employee Count"
                      name="employeeCount"
                      value={customerData.employeeCount}
                      onChange={handleInputChange}
                      options={['1-10', '11-50', '51-200', '201-500', '500+']}
                      editing={isEditing}
                    />
                    <InputField
                      label="Website"
                      name="website"
                      value={customerData.website}
                      onChange={handleInputChange}
                      icon={GlobeAltIcon}
                      placeholder="https://example.com"
                      editing={isEditing}
                      colSpan={2}
                    />
                  </div>

                  <h3 className="text-md font-semibold text-gray-800 mt-6 mb-3">Business Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Address Line 1"
                      name="address.line1"
                      value={customerData.address.line1}
                      onChange={handleInputChange}
                      placeholder="Street address"
                      editing={isEditing}
                      colSpan={2}
                    />
                    <InputField
                      label="Address Line 2"
                      name="address.line2"
                      value={customerData.address.line2}
                      onChange={handleInputChange}
                      placeholder="Landmark (optional)"
                      editing={isEditing}
                      colSpan={2}
                    />
                    <InputField
                      label="City"
                      name="address.city"
                      value={customerData.address.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      editing={isEditing}
                    />
                    <InputField
                      label="State"
                      name="address.state"
                      value={customerData.address.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      editing={isEditing}
                    />
                    <InputField
                      label="Pincode"
                      name="address.pincode"
                      value={customerData.address.pincode}
                      onChange={handleInputChange}
                      placeholder="Pincode"
                      editing={isEditing}
                    />
                    <InputField
                      label="Country"
                      name="address.country"
                      value={customerData.address.country}
                      onChange={handleInputChange}
                      placeholder="Country"
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}

              {/* Export Tab */}
              {activeTab === 'export' && (
                <motion.div
                  key="export"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <GlobeAltIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Export Details
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Export Countries <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={customerData.exportDetails.countries.join(', ')}
                        onChange={(e) => handleArrayInput(e, 'countries')}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        placeholder="e.g., USA, UK, UAE, Singapore"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Currencies
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {['USD', 'EUR', 'GBP', 'INR', 'AED', 'SGD'].map(currency => (
                          <label key={currency} className="flex items-center space-x-1">
                            <input
                              type="checkbox"
                              checked={customerData.exportDetails.preferredCurrencies.includes(currency)}
                              onChange={(e) => {
                                const newCurrencies = e.target.checked
                                  ? [...customerData.exportDetails.preferredCurrencies, currency]
                                  : customerData.exportDetails.preferredCurrencies.filter(c => c !== currency);
                                setCustomerData(prev => ({
                                  ...prev,
                                  exportDetails: {
                                    ...prev.exportDetails,
                                    preferredCurrencies: newCurrencies
                                  }
                                }));
                              }}
                              disabled={!isEditing}
                              className="rounded text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{currency}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <SelectField
                      label="Shipping Terms"
                      name="exportDetails.shippingTerms"
                      value={customerData.exportDetails.shippingTerms}
                      onChange={handleInputChange}
                      options={['FOB', 'CIF', 'EXW', 'DDP', 'FCA']}
                      editing={isEditing}
                      isArray
                    />

                    <InputField
                      label="Port of Loading"
                      name="exportDetails.portOfLoading"
                      value={customerData.exportDetails.portOfLoading}
                      onChange={handleInputChange}
                      icon={MapPinIcon}
                      placeholder="e.g., Mundra Port, Nhava Sheva"
                      editing={isEditing}
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Certifications <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={customerData.exportDetails.certifications.join(', ')}
                        onChange={(e) => handleArrayInput(e, 'certifications')}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        placeholder="e.g., ISO 9001, HACCP, Organic"
                      />
                    </div>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={customerData.exportDetails.insurancePreference}
                        onChange={(e) => setCustomerData(prev => ({
                          ...prev,
                          exportDetails: {
                            ...prev.exportDetails,
                            insurancePreference: e.target.checked
                          }
                        }))}
                        disabled={!isEditing}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">I require cargo insurance</span>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* Banking Tab */}
              {activeTab === 'banking' && (
                <motion.div
                  key="banking"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <BanknotesIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Banking Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Account Holder Name"
                      name="bankDetails.accountName"
                      value={customerData.bankDetails.accountName}
                      onChange={handleInputChange}
                      icon={UserIcon}
                      placeholder="As per bank records"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Account Number"
                      name="bankDetails.accountNumber"
                      value={customerData.bankDetails.accountNumber}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="Enter account number"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="IFSC Code"
                      name="bankDetails.ifscCode"
                      value={customerData.bankDetails.ifscCode}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="SBIN0001234"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Bank Name"
                      name="bankDetails.bankName"
                      value={customerData.bankDetails.bankName}
                      onChange={handleInputChange}
                      icon={BuildingOfficeIcon}
                      placeholder="Enter bank name"
                      editing={isEditing}
                    />
                    <InputField
                      label="Branch Name"
                      name="bankDetails.branchName"
                      value={customerData.bankDetails.branchName}
                      onChange={handleInputChange}
                      icon={MapPinIcon}
                      placeholder="Enter branch name"
                      editing={isEditing}
                    />
                    <InputField
                      label="SWIFT Code"
                      name="bankDetails.swiftCode"
                      value={customerData.bankDetails.swiftCode}
                      onChange={handleInputChange}
                      icon={GlobeAltIcon}
                      placeholder="For international transfers"
                      editing={isEditing}
                    />
                    <SelectField
                      label="Account Type"
                      name="bankDetails.accountType"
                      value={customerData.bankDetails.accountType}
                      onChange={handleInputChange}
                      options={['Current', 'Savings', 'Corporate']}
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}

              {/* Documents Tab */}
              {activeTab === 'documents' && (
                <motion.div
                  key="documents"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <DocumentTextIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Documents & KYC
                  </h2>
                  <p className="text-sm text-gray-600 mb-4">Upload your documents for verification. All documents are securely stored.</p>
                  
                  <div className="space-y-3">
                    <DocumentRow
                      label="GST Certificate"
                      type="gst"
                      document={documents.gst}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.gst}
                      required
                    />
                    <DocumentRow
                      label="PAN Card"
                      type="pan"
                      document={documents.pan}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.pan}
                      required
                    />
                    <DocumentRow
                      label="Import-Export Code (IEC)"
                      type="iec"
                      document={documents.iec}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.iec}
                      required
                    />
                    <DocumentRow
                      label="Address Proof"
                      type="addressProof"
                      document={documents.addressProof}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.addressProof}
                      required
                    />
                    <DocumentRow
                      label="Bank Proof"
                      type="bankProof"
                      document={documents.bankProof}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.bankProof}
                      required
                    />
                    <DocumentRow
                      label="Company Registration"
                      type="companyRegistration"
                      document={documents.companyRegistration}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.companyRegistration}
                    />
                  </div>
                </motion.div>
              )}

              {/* Preferences Tab */}
              {activeTab === 'preferences' && (
                <motion.div
                  key="preferences"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <ShoppingBagIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Business Preferences
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Products <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={customerData.preferences.preferredProducts.join(', ')}
                        onChange={handlePreferencesChange}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        placeholder="e.g., Organic Grains, Spices, Fruits"
                      />
                    </div>
                    
                    <SelectField
                      label="Quality Requirement"
                      name="preferences.qualityRequirement"
                      value={customerData.preferences.qualityRequirement}
                      onChange={handleInputChange}
                      options={['Premium', 'Grade A', 'Standard', 'Economy']}
                      editing={isEditing}
                    />
                    
                    <SelectField
                      label="Delivery Frequency"
                      name="preferences.deliveryFrequency"
                      value={customerData.preferences.deliveryFrequency}
                      onChange={handleInputChange}
                      options={['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'Quarterly']}
                      editing={isEditing}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Min Order Value (₹)"
                        name="preferences.minOrderValue"
                        value={customerData.preferences.minOrderValue}
                        onChange={handleInputChange}
                        type="number"
                        placeholder="Minimum"
                        editing={isEditing}
                      />
                      <InputField
                        label="Max Order Value (₹)"
                        name="preferences.maxOrderValue"
                        value={customerData.preferences.maxOrderValue}
                        onChange={handleInputChange}
                        type="number"
                        placeholder="Maximum"
                        editing={isEditing}
                      />
                    </div>
                    
                    <SelectField
                      label="Payment Terms"
                      name="preferences.paymentTerms"
                      value={customerData.preferences.paymentTerms}
                      onChange={handleInputChange}
                      options={['Letter of Credit', 'Advance Payment', 'Net 30', 'Net 60', 'Documents Against Payment']}
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Stats Cards (Equal Size) */}
          <div className="space-y-4">
            {/* Account Overview Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-md p-5 text-white"
            >
              <h3 className="font-semibold mb-3 flex items-center">
                <ChartBarIcon className="w-4 h-4 mr-2" />
                Account Overview
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Total Orders</span>
                  <span className="font-bold">{customerData.stats.totalOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Successful Orders</span>
                  <span className="font-bold">{customerData.stats.successfulOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Success Rate</span>
                  <span className="font-bold">
                    {customerData.stats.totalOrders > 0 
                      ? Math.round((customerData.stats.successfulOrders / customerData.stats.totalOrders) * 100)
                      : 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Total Value</span>
                  <span className="font-bold">{customerData.stats.totalValue}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Avg. Order Value</span>
                  <span className="font-bold">{customerData.stats.avgOrderValue}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Rating</span>
                  <span className="font-bold flex items-center">
                    {customerData.stats.rating} <StarIcon className="w-3 h-3 ml-1 text-yellow-400" />
                  </span>
                </div>
              </div>

              {/* Verified Badges */}
              {customerData.stats.verifiedBadges.length > 0 && (
                <div className="mt-3 pt-3 border-t border-blue-400">
                  <div className="flex flex-wrap gap-1">
                    {customerData.stats.verifiedBadges.map((badge, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                        ✓ {badge}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Document Status Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-5 border border-gray-100"
            >
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <ShieldCheckIcon className="w-4 h-4 mr-2 text-blue-600" />
                Document Status
              </h3>
              <div className="space-y-3">
                {Object.entries(documents).map(([key, doc]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getDocumentStatusIcon(doc)}
                      <span className="text-xs text-gray-600 capitalize">
                        {key === 'iec' ? 'IEC' : 
                         key === 'addressProof' ? 'Address' :
                         key === 'bankProof' ? 'Bank Proof' :
                         key === 'companyRegistration' ? 'Company Reg' : key.toUpperCase()}
                      </span>
                    </div>
                    <span className={`text-xs font-medium ${
                      doc.verified ? 'text-green-600' : 
                      doc.status === 'uploaded' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {getDocumentStatusText(doc)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-4 pt-3 border-t border-gray-200 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xl font-bold text-blue-600">
                    {Object.values(documents).filter(d => d.verified).length}
                  </p>
                  <p className="text-xs text-gray-500">Verified</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-yellow-600">
                    {Object.values(documents).filter(d => d.status === 'uploaded' && !d.verified).length}
                  </p>
                  <p className="text-xs text-gray-500">Pending</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-red-600">
                    {Object.values(documents).filter(d => d.status === 'pending').length}
                  </p>
                  <p className="text-xs text-gray-500">Required</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Document View Modal */}
      <AnimatePresence>
        {showDocumentModal && selectedDocType && documents[selectedDocType]?.file && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDocumentModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-3 flex justify-between items-center">
                <h3 className="text-white font-semibold capitalize">{selectedDocType} Document</h3>
                <button onClick={() => setShowDocumentModal(false)} className="text-white/80 hover:text-white">
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5">
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-center text-gray-900">{documents[selectedDocType].name}</p>
                  <p className="text-xs text-center text-gray-500 mt-1">
                    Uploaded: {documents[selectedDocType].uploadedAt}
                  </p>
                </div>
                
                {documents[selectedDocType].verified && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg flex items-center justify-center space-x-1">
                    <CheckCircleSolid className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-green-600">Verified Document</span>
                  </div>
                )}

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    Download
                  </button>
                  <button
                    onClick={() => setShowDocumentModal(false)}
                    className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 transition-colors"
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
  );
};

// Helper Components

const InputField = ({ label, name, value, onChange, icon: Icon, type = 'text', placeholder, editing, required, colSpan }) => (
  <div className={`${colSpan ? 'md:col-span-2' : ''}`}>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        disabled={!editing}
        placeholder={placeholder}
        className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-600 text-sm`}
      />
    </div>
  </div>
);

const SelectField = ({ label, name, value, onChange, options, editing, isArray }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    {isArray ? (
      <select
        name={name}
        value={Array.isArray(value) ? value[0] || '' : value}
        onChange={onChange}
        disabled={!editing}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 text-sm"
      >
        <option value="">Select {label}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    ) : (
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={!editing}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 text-sm"
      >
        <option value="">Select {label}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    )}
  </div>
);

const DocumentRow = ({ label, type, document, onUpload, onRemove, onView, uploadProgress, required }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onUpload(type, file);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-gray-50 rounded-lg gap-2 hover:bg-gray-100 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <DocumentTextIcon className="w-4 h-4 text-gray-600 flex-shrink-0" />
          <span className="text-sm font-medium text-gray-900 truncate">{label}</span>
          {required && <span className="text-xs text-red-500 flex-shrink-0">*</span>}
        </div>
        {document.status === 'uploaded' && (
          <p className="text-xs text-gray-500 mt-1 truncate">
            {document.name} • {document.uploadedAt}
          </p>
        )}
        {uploadProgress && uploadProgress < 100 && (
          <div className="mt-1">
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                className="h-full bg-blue-500"
              />
            </div>
            <p className="text-xs text-gray-500 mt-0.5">Uploading... {uploadProgress}%</p>
          </div>
        )}
      </div>
      
      <div className="flex items-center space-x-2 self-end sm:self-center">
        {/* Status Icon */}
        <div className="flex-shrink-0">
          {document.verified ? (
            <CheckCircleSolid className="w-4 h-4 text-green-500" />
          ) : document.status === 'uploaded' ? (
            <ClockIcon className="w-4 h-4 text-yellow-500" />
          ) : (
            <ExclamationCircleIcon className="w-4 h-4 text-gray-400" />
          )}
        </div>

        {/* Action Buttons */}
        {document.status === 'uploaded' && (
          <>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onView(type)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <EyeIcon className="w-4 h-4 text-gray-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onRemove(type)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <TrashIcon className="w-4 h-4 text-red-500" />
            </motion.button>
          </>
        )}

        {/* Upload Button */}
        {document.status !== 'uploaded' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current.click()}
            className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
          >
            <ArrowUpTrayIcon className="w-3 h-3" />
            <span>Upload</span>
          </motion.button>
        )}

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
        />
      </div>
    </div>
  );
};

export default CustomerProfile;