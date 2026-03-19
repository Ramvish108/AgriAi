import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserIcon, 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  IdentificationIcon,
  DocumentTextIcon,
  PencilIcon,
  CameraIcon,
  BeakerIcon,
  TruckIcon,
  CalendarIcon,
  ChartBarIcon,
  StarIcon,
  DocumentCheckIcon,
  ShieldCheckIcon,
  CloudArrowUpIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon,
  TrashIcon,
  BriefcaseIcon,
  CurrencyRupeeIcon,
  SunIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';
import useAuthStore from '../Store/authStore';

const FarmerProfile = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [profileCompletion, setProfileCompletion] = useState(0);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [selectedDocType, setSelectedDocType] = useState(null);
  const [uploadProgress, setUploadProgress] = useState({});

  // Farmer Profile Data - Empty initially for user to fill
  const [farmerData, setFarmerData] = useState({
    // Personal Info
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    whatsapp: '',
    alternatePhone: '',
    dob: '',
    gender: '',
    
    // Professional Info
    farmerType: 'Farmer',
    experience: '',
    education: '',
    
    // Address
    address: {
      line1: '',
      line2: '',
      village: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    
    // Farm Details
    farmDetails: {
      farmSize: '',
      farmSizeUnit: 'acres',
      soilType: '',
      waterSource: '',
      irrigationType: '',
      electricityConnection: 'No',
      organicCertified: false,
      organicCertNumber: '',
      farmLatitude: '',
      farmLongitude: ''
    },
    
    // Crops
    crops: {
      mainCrops: [],
      seasonalCrops: [],
      averageYield: '',
      yieldUnit: 'tons/acre',
      lastHarvest: '',
      nextPlanting: ''
    },
    
    // Equipment
    equipment: {
      owned: [],
      verified: false
    },
    
    // Bank Details
    bankDetails: {
      accountName: '',
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      branchName: '',
      upiId: '',
      accountType: 'Savings'
    },
    
    // Certifications & Badges
    certifications: [],
    verifiedBadges: [],
    
    // Stats
    stats: {
      totalOrders: 0,
      successfulOrders: 0,
      totalSold: '0 kg',
      avgRating: 0,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      customerSatisfaction: 0
    }
  });

  // Document state - Initially empty
  const [documents, setDocuments] = useState({
    aadhar: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    pan: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    landRecords: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    soilTest: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    bankPassbook: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    organicCert: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    cropInsurance: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false },
    farmPhotos: { file: null, name: '', status: 'pending', uploadedAt: null, verified: false }
  });

  // Calculate profile completion
  useEffect(() => {
    calculateProfileCompletion();
  }, [farmerData, documents]);

  const calculateProfileCompletion = () => {
    let totalFields = 0;
    let filledFields = 0;

    // Personal Info (7 fields)
    const personalFields = ['name', 'email', 'phone', 'whatsapp', 'dob', 'gender', 'farmerType'];
    personalFields.forEach(field => {
      totalFields++;
      if (farmerData[field] && farmerData[field].toString().trim() !== '') filledFields++;
    });

    // Address (7 fields)
    const addressFields = ['line1', 'village', 'city', 'state', 'pincode', 'country'];
    addressFields.forEach(field => {
      totalFields++;
      if (farmerData.address[field] && farmerData.address[field].toString().trim() !== '') filledFields++;
    });

    // Farm Details (5 fields)
    const farmFields = ['farmSize', 'soilType', 'waterSource', 'irrigationType', 'electricityConnection'];
    farmFields.forEach(field => {
      totalFields++;
      if (farmerData.farmDetails[field] && farmerData.farmDetails[field].toString().trim() !== '') filledFields++;
    });

    // Bank Details (5 fields)
    const bankFields = ['accountName', 'accountNumber', 'ifscCode', 'bankName', 'upiId'];
    bankFields.forEach(field => {
      totalFields++;
      if (farmerData.bankDetails[field] && farmerData.bankDetails[field].toString().trim() !== '') filledFields++;
    });

    // Crops (2 fields)
    if (farmerData.crops.mainCrops.length > 0) filledFields++;
    totalFields++;
    if (farmerData.crops.averageYield) filledFields++;
    totalFields++;

    // Documents (8 documents)
    Object.values(documents).forEach(doc => {
      totalFields++;
      if (doc.status === 'uploaded' || doc.verified) filledFields++;
    });

    const percentage = Math.round((filledFields / totalFields) * 100);
    setProfileCompletion(percentage);
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFarmerData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else if (name.includes('farmDetails.')) {
      const field = name.split('.')[1];
      setFarmerData(prev => ({
        ...prev,
        farmDetails: {
          ...prev.farmDetails,
          [field]: value
        }
      }));
    } else if (name.includes('bankDetails.')) {
      const field = name.split('.')[1];
      setFarmerData(prev => ({
        ...prev,
        bankDetails: {
          ...prev.bankDetails,
          [field]: value
        }
      }));
    } else if (name.includes('crops.')) {
      const field = name.split('.')[1];
      setFarmerData(prev => ({
        ...prev,
        crops: {
          ...prev.crops,
          [field]: value
        }
      }));
    } else {
      setFarmerData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle array inputs (crops)
  const handleArrayInput = (e, field) => {
    const value = e.target.value.split(',').map(item => item.trim());
    setFarmerData(prev => ({
      ...prev,
      crops: {
        ...prev.crops,
        [field]: value
      }
    }));
  };

  // Handle equipment array
  const handleEquipmentChange = (e) => {
    const value = e.target.value.split(',').map(item => item.trim());
    setFarmerData(prev => ({
      ...prev,
      equipment: {
        ...prev.equipment,
        owned: value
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
    
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setIsEditing(false);
      
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1500);
  };

  // Get document status
  const getDocumentStatusIcon = (doc) => {
    if (doc.verified) return <CheckCircleSolid className="w-5 h-5 text-green-500" />;
    if (doc.status === 'uploaded') return <ClockIcon className="w-5 h-5 text-yellow-500" />;
    return <XCircleIcon className="w-5 h-5 text-gray-400" />;
  };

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
    return '🌱';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 pt-20">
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
              {/* Avatar */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative"
              >
                <motion.div
                  animate={{ rotate: isEditing ? 360 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-lg flex items-center justify-center"
                >
                  <span className="text-white text-3xl md:text-4xl font-bold">
                    {farmerData.name ? farmerData.name.charAt(0).toUpperCase() : 'F'}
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
                  {farmerData.name || 'Farmer Name'}
                </h1>
                <p className="text-gray-600 flex items-center mt-1 text-sm md:text-base">
                  <UserIcon className="w-4 h-4 mr-1" />
                  {farmerData.farmerType || 'Farmer'} 
                  {farmerData.experience && ` • ${farmerData.experience} experience`}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="px-2 py-1 bg-green-100 text-green-600 rounded-full text-xs font-medium flex items-center">
                    <MapPinIcon className="w-3 h-3 mr-1" />
                    {farmerData.address.village || farmerData.address.city || 'Location not set'}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center">
                    <CalendarIcon className="w-3 h-3 mr-1" />
                    Since {farmerData.stats.memberSince}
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
                  : 'bg-white text-green-600 border border-green-200'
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
                <h3 className="font-semibold text-gray-900">Farmer Profile Completion</h3>
                <p className="text-xs text-gray-600">
                  {profileCompletion >= 80 
                    ? 'Excellent! Your profile is complete' 
                    : profileCompletion >= 50 
                    ? 'Good progress! Keep adding details' 
                    : 'Complete your profile to start selling'}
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
              { id: 'farm', label: 'Farm Details', icon: SunIcon },
              { id: 'crops', label: 'Crops', icon: BeakerIcon },
              { id: 'documents', label: 'Documents', icon: DocumentTextIcon },
              { id: 'banking', label: 'Banking', icon: CurrencyRupeeIcon },
              { id: 'badges', label: 'Badges', icon: StarIcon }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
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
                    <UserIcon className="w-5 h-5 mr-2 text-green-600" />
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Full Name"
                      name="name"
                      value={farmerData.name}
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
                      value={farmerData.email}
                      onChange={handleInputChange}
                      icon={EnvelopeIcon}
                      placeholder="Enter your email"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Phone Number"
                      name="phone"
                      value={farmerData.phone}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="Enter phone number"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="WhatsApp Number"
                      name="whatsapp"
                      value={farmerData.whatsapp}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="WhatsApp number"
                      editing={isEditing}
                    />
                    <InputField
                      label="Alternate Phone"
                      name="alternatePhone"
                      value={farmerData.alternatePhone}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="Alternate number"
                      editing={isEditing}
                    />
                    <InputField
                      label="Date of Birth"
                      name="dob"
                      type="date"
                      value={farmerData.dob}
                      onChange={handleInputChange}
                      icon={CalendarIcon}
                      editing={isEditing}
                    />
                    <SelectField
                      label="Gender"
                      name="gender"
                      value={farmerData.gender}
                      onChange={handleInputChange}
                      options={['Male', 'Female', 'Other']}
                      editing={isEditing}
                    />
                    <SelectField
                      label="Farmer Type"
                      name="farmerType"
                      value={farmerData.farmerType}
                      onChange={handleInputChange}
                      options={['Farmer', 'Organic Farmer', 'Contract Farmer', 'Dairy Farmer', 'Poultry Farmer']}
                      editing={isEditing}
                    />
                    <InputField
                      label="Experience"
                      name="experience"
                      value={farmerData.experience}
                      onChange={handleInputChange}
                      icon={BriefcaseIcon}
                      placeholder="e.g., 8 years"
                      editing={isEditing}
                    />
                    <InputField
                      label="Education"
                      name="education"
                      value={farmerData.education}
                      onChange={handleInputChange}
                      icon={AcademicCapIcon}
                      placeholder="e.g., B.Sc Agriculture"
                      editing={isEditing}
                    />
                  </div>

                  <h3 className="text-md font-semibold text-gray-800 mt-6 mb-3">Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Address Line 1"
                      name="address.line1"
                      value={farmerData.address.line1}
                      onChange={handleInputChange}
                      placeholder="Street address"
                      editing={isEditing}
                      colSpan={2}
                    />
                    <InputField
                      label="Address Line 2"
                      name="address.line2"
                      value={farmerData.address.line2}
                      onChange={handleInputChange}
                      placeholder="Landmark (optional)"
                      editing={isEditing}
                      colSpan={2}
                    />
                    <InputField
                      label="Village"
                      name="address.village"
                      value={farmerData.address.village}
                      onChange={handleInputChange}
                      placeholder="Village name"
                      editing={isEditing}
                    />
                    <InputField
                      label="City"
                      name="address.city"
                      value={farmerData.address.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      editing={isEditing}
                    />
                    <InputField
                      label="State"
                      name="address.state"
                      value={farmerData.address.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      editing={isEditing}
                    />
                    <InputField
                      label="Pincode"
                      name="address.pincode"
                      value={farmerData.address.pincode}
                      onChange={handleInputChange}
                      placeholder="Pincode"
                      editing={isEditing}
                    />
                    <InputField
                      label="Country"
                      name="address.country"
                      value={farmerData.address.country}
                      onChange={handleInputChange}
                      placeholder="Country"
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}

              {/* Farm Details Tab */}
              {activeTab === 'farm' && (
                <motion.div
                  key="farm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <SunIcon className="w-5 h-5 mr-2 text-green-600" />
                    Farm Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex space-x-2">
                      <InputField
                        label="Farm Size"
                        name="farmDetails.farmSize"
                        value={farmerData.farmDetails.farmSize}
                        onChange={handleInputChange}
                        type="number"
                        placeholder="Enter size"
                        editing={isEditing}
                      />
                      <SelectField
                        label="Unit"
                        name="farmDetails.farmSizeUnit"
                        value={farmerData.farmDetails.farmSizeUnit}
                        onChange={handleInputChange}
                        options={['acres', 'hectares', 'sq ft']}
                        editing={isEditing}
                        className="w-24"
                      />
                    </div>
                    
                    <SelectField
                      label="Soil Type"
                      name="farmDetails.soilType"
                      value={farmerData.farmDetails.soilType}
                      onChange={handleInputChange}
                      options={['Black Soil', 'Red Soil', 'Alluvial Soil', 'Clay Soil', 'Sandy Soil', 'Loamy Soil']}
                      editing={isEditing}
                    />
                    
                    <SelectField
                      label="Water Source"
                      name="farmDetails.waterSource"
                      value={farmerData.farmDetails.waterSource}
                      onChange={handleInputChange}
                      options={['Borewell', 'Well', 'Canal', 'River', 'Rain-fed', 'Mixed']}
                      editing={isEditing}
                    />
                    
                    <SelectField
                      label="Irrigation Type"
                      name="farmDetails.irrigationType"
                      value={farmerData.farmDetails.irrigationType}
                      onChange={handleInputChange}
                      options={['Drip Irrigation', 'Sprinkler', 'Flood Irrigation', 'Furrow', 'Rain-fed']}
                      editing={isEditing}
                    />
                    
                    <SelectField
                      label="Electricity Connection"
                      name="farmDetails.electricityConnection"
                      value={farmerData.farmDetails.electricityConnection}
                      onChange={handleInputChange}
                      options={['Yes', 'No', 'Solar']}
                      editing={isEditing}
                    />
                    
                    <div className="flex items-center space-x-2 p-2">
                      <input
                        type="checkbox"
                        checked={farmerData.farmDetails.organicCertified}
                        onChange={(e) => setFarmerData(prev => ({
                          ...prev,
                          farmDetails: {
                            ...prev.farmDetails,
                            organicCertified: e.target.checked
                          }
                        }))}
                        disabled={!isEditing}
                        className="rounded text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">Organic Certified</span>
                    </div>

                    {farmerData.farmDetails.organicCertified && (
                      <InputField
                        label="Organic Certificate Number"
                        name="farmDetails.organicCertNumber"
                        value={farmerData.farmDetails.organicCertNumber}
                        onChange={handleInputChange}
                        placeholder="Enter certificate number"
                        editing={isEditing}
                        colSpan={2}
                      />
                    )}

                    <div className="col-span-2 grid grid-cols-2 gap-4">
                      <InputField
                        label="Farm Latitude"
                        name="farmDetails.farmLatitude"
                        value={farmerData.farmDetails.farmLatitude}
                        onChange={handleInputChange}
                        placeholder="e.g., 18.5204"
                        editing={isEditing}
                      />
                      <InputField
                        label="Farm Longitude"
                        name="farmDetails.farmLongitude"
                        value={farmerData.farmDetails.farmLongitude}
                        onChange={handleInputChange}
                        placeholder="e.g., 73.8567"
                        editing={isEditing}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Crops Tab */}
              {activeTab === 'crops' && (
                <motion.div
                  key="crops"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <BeakerIcon className="w-5 h-5 mr-2 text-green-600" />
                    Crop Information
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Main Crops <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={farmerData.crops.mainCrops.join(', ')}
                        onChange={(e) => handleArrayInput(e, 'mainCrops')}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                        placeholder="e.g., Wheat, Rice, Sugarcane"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Seasonal Crops <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={farmerData.crops.seasonalCrops.join(', ')}
                        onChange={(e) => handleArrayInput(e, 'seasonalCrops')}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                        placeholder="e.g., Tomatoes, Onions, Peas"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Average Yield"
                        name="crops.averageYield"
                        value={farmerData.crops.averageYield}
                        onChange={handleInputChange}
                        type="number"
                        placeholder="Enter yield"
                        editing={isEditing}
                      />
                      <SelectField
                        label="Yield Unit"
                        name="crops.yieldUnit"
                        value={farmerData.crops.yieldUnit}
                        onChange={handleInputChange}
                        options={['tons/acre', 'kg/acre', 'quintals/acre', 'tons/hectare']}
                        editing={isEditing}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Last Harvest Date"
                        name="crops.lastHarvest"
                        type="date"
                        value={farmerData.crops.lastHarvest}
                        onChange={handleInputChange}
                        editing={isEditing}
                      />
                      <InputField
                        label="Next Planting Date"
                        name="crops.nextPlanting"
                        type="date"
                        value={farmerData.crops.nextPlanting}
                        onChange={handleInputChange}
                        editing={isEditing}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Equipment Owned <span className="text-gray-400 text-xs">(comma separated)</span>
                      </label>
                      <input
                        type="text"
                        value={farmerData.equipment.owned.join(', ')}
                        onChange={handleEquipmentChange}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                        placeholder="e.g., Tractor, Harvester, Pump Set"
                      />
                    </div>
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
                    <DocumentTextIcon className="w-5 h-5 mr-2 text-green-600" />
                    Documents & KYC
                  </h2>
                  <p className="text-sm text-gray-600 mb-4">Upload your documents for verification. All documents are securely stored.</p>
                  
                  <div className="space-y-3">
                    <DocumentRow
                      label="Aadhar Card"
                      type="aadhar"
                      document={documents.aadhar}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.aadhar}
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
                      label="Land Records / 7/12 Extract"
                      type="landRecords"
                      document={documents.landRecords}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.landRecords}
                      required
                    />
                    <DocumentRow
                      label="Soil Test Report"
                      type="soilTest"
                      document={documents.soilTest}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.soilTest}
                    />
                    <DocumentRow
                      label="Bank Passbook"
                      type="bankPassbook"
                      document={documents.bankPassbook}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.bankPassbook}
                      required
                    />
                    <DocumentRow
                      label="Organic Certificate"
                      type="organicCert"
                      document={documents.organicCert}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.organicCert}
                    />
                    <DocumentRow
                      label="Crop Insurance"
                      type="cropInsurance"
                      document={documents.cropInsurance}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.cropInsurance}
                    />
                    <DocumentRow
                      label="Farm Photos"
                      type="farmPhotos"
                      document={documents.farmPhotos}
                      onUpload={handleDocumentUpload}
                      onRemove={handleRemoveDocument}
                      onView={(type) => {
                        setSelectedDocType(type);
                        setShowDocumentModal(true);
                      }}
                      uploadProgress={uploadProgress.farmPhotos}
                    />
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
                    <CurrencyRupeeIcon className="w-5 h-5 mr-2 text-green-600" />
                    Banking Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Account Holder Name"
                      name="bankDetails.accountName"
                      value={farmerData.bankDetails.accountName}
                      onChange={handleInputChange}
                      icon={UserIcon}
                      placeholder="As per bank records"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Account Number"
                      name="bankDetails.accountNumber"
                      value={farmerData.bankDetails.accountNumber}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="Enter account number"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="IFSC Code"
                      name="bankDetails.ifscCode"
                      value={farmerData.bankDetails.ifscCode}
                      onChange={handleInputChange}
                      icon={DocumentTextIcon}
                      placeholder="SBIN0001234"
                      editing={isEditing}
                      required
                    />
                    <InputField
                      label="Bank Name"
                      name="bankDetails.bankName"
                      value={farmerData.bankDetails.bankName}
                      onChange={handleInputChange}
                      icon={BuildingOfficeIcon}
                      placeholder="Enter bank name"
                      editing={isEditing}
                    />
                    <InputField
                      label="Branch Name"
                      name="bankDetails.branchName"
                      value={farmerData.bankDetails.branchName}
                      onChange={handleInputChange}
                      icon={MapPinIcon}
                      placeholder="Enter branch name"
                      editing={isEditing}
                    />
                    <InputField
                      label="UPI ID"
                      name="bankDetails.upiId"
                      value={farmerData.bankDetails.upiId}
                      onChange={handleInputChange}
                      icon={PhoneIcon}
                      placeholder="example@okhdfcbank"
                      editing={isEditing}
                    />
                    <SelectField
                      label="Account Type"
                      name="bankDetails.accountType"
                      value={farmerData.bankDetails.accountType}
                      onChange={handleInputChange}
                      options={['Savings', 'Current', 'Joint']}
                      editing={isEditing}
                    />
                  </div>
                </motion.div>
              )}

              {/* Badges Tab */}
              {activeTab === 'badges' && (
                <motion.div
                  key="badges"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <StarIcon className="w-5 h-5 mr-2 text-green-600" />
                    Verified Badges & Achievements
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {farmerData.verifiedBadges.length > 0 ? (
                      farmerData.verifiedBadges.map((badge, idx) => (
                        <div key={idx} className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                          <div className="flex items-center space-x-2">
                            <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                            <span className="font-medium text-gray-800">{badge}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 text-center py-8 text-gray-500">
                        <StarIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                        <p>No badges yet. Complete your profile to earn badges.</p>
                      </div>
                    )}
                  </div>

                  {/* Available Badges Preview */}
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Available Badges</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Organic Farmer', 'Premium Supplier', '5+ Years', 'High Yield', 'Eco-Friendly'].map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Stats Cards */}
          <div className="space-y-4">
            {/* Farm Overview Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl shadow-md p-5 text-white"
            >
              <h3 className="font-semibold mb-3 flex items-center">
                <ChartBarIcon className="w-4 h-4 mr-2" />
                Farm Overview
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Total Orders</span>
                  <span className="font-bold">{farmerData.stats.totalOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Successful Orders</span>
                  <span className="font-bold">{farmerData.stats.successfulOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Success Rate</span>
                  <span className="font-bold">
                    {farmerData.stats.totalOrders > 0 
                      ? Math.round((farmerData.stats.successfulOrders / farmerData.stats.totalOrders) * 100)
                      : 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Total Sold</span>
                  <span className="font-bold">{farmerData.stats.totalSold}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Customer Rating</span>
                  <span className="font-bold flex items-center">
                    {farmerData.stats.avgRating} <StarIcon className="w-3 h-3 ml-1 text-yellow-400" />
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Document Status Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-5 border border-gray-100"
            >
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <ShieldCheckIcon className="w-4 h-4 mr-2 text-green-600" />
                Document Status
              </h3>
              <div className="space-y-3">
                {Object.entries(documents).map(([key, doc]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getDocumentStatusIcon(doc)}
                      <span className="text-xs text-gray-600 capitalize">
                        {key === 'landRecords' ? 'Land Records' : 
                         key === 'soilTest' ? 'Soil Test' :
                         key === 'bankPassbook' ? 'Bank Passbook' :
                         key === 'organicCert' ? 'Organic Cert' :
                         key === 'cropInsurance' ? 'Crop Insurance' :
                         key === 'farmPhotos' ? 'Farm Photos' : key.toUpperCase()}
                      </span>
                    </div>
                    <span className={`text-xs font-medium ${
                      doc.verified ? 'text-green-600' : 
                      doc.status === 'uploaded' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {doc.verified ? 'Verified' : doc.status === 'uploaded' ? 'Pending' : 'Required'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-4 pt-3 border-t border-gray-200 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xl font-bold text-green-600">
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
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 flex justify-between items-center">
                <h3 className="text-white font-semibold capitalize">{selectedDocType} Document</h3>
                <button onClick={() => setShowDocumentModal(false)} className="text-white/80 hover:text-white">
                  <XCircleIcon className="w-5 h-5" />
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
                  <button className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors">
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
        className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50 disabled:text-gray-600 text-sm`}
      />
    </div>
  </div>
);

const SelectField = ({ label, name, value, onChange, options, editing, className }) => (
  <div className={className}>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      disabled={!editing}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50 text-sm"
    >
      <option value="">Select {label}</option>
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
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
                className="h-full bg-green-500"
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
            <XCircleIcon className="w-4 h-4 text-gray-400" />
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
            className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1"
          >
            <CloudArrowUpIcon className="w-3 h-3" />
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

export default FarmerProfile;