import React, { useState, useEffect } from 'react';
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
  BuildingOfficeIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  BeakerIcon,
  TruckIcon,
  CalendarIcon,
  ChartBarIcon,
  StarIcon,
  DocumentCheckIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';
import useAuthStore from '../Store/authStore';

const ProfilePage = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [kycScore, setKycScore] = useState(0);
  
  // Farmer Profile Data
  const [farmerData, setFarmerData] = useState({
    // Personal Info
    name: user?.name || 'Rajesh Kumar',
    email: user?.email || 'rajesh.kumar@farm.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
    dob: '1985-05-15',
    gender: 'Male',
    
    // Address
    address: '123 Green Farm, Pune Road',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    village: 'Wagholi',
    
    // Identity Documents
    aadharNumber: '1234-5678-9012',
    aadharVerified: true,
    panNumber: 'ABCDE1234F',
    panVerified: true,
    voterId: 'MH123456789',
    voterVerified: false,
    drivingLicense: 'MH12 20240012345',
    dlVerified: false,
    
    // Bank Details
    accountNumber: '12345678901',
    ifscCode: 'SBIN0001234',
    bankName: 'State Bank of India',
    branchName: 'Pune Main',
    accountVerified: true,
    upiId: 'rajesh.kumar@okhdfcbank',
    
    // Farm Details
    farmSize: '5.2 acres',
    farmSizeVerified: true,
    soilType: 'Black Soil',
    soilTestReport: 'Available',
    waterSource: 'Borewell',
    irrigationType: 'Drip Irrigation',
    electricityConnection: 'Yes',
    
    // Certifications
    organicCertified: true,
    organicCertNumber: 'ORG/2024/12345',
    organicExpiry: '2025-12-31',
    fpoMembership: 'FPO/Pune/123',
    trainingCompleted: ['Modern Farming', 'Organic Practices', 'Water Management'],
    
    // Crops
    mainCrops: ['Wheat', 'Sugarcane', 'Vegetables'],
    seasonalCrops: ['Tomatoes', 'Onions'],
    averageYield: '12 tons/acre',
    
    // Experience
    experience: '8 years',
    education: 'B.Sc Agriculture',
    previousWork: 'Worked with IFFCO for 3 years',
    
    // Equipment
    equipmentOwned: ['Tractor', 'Harvester', 'Pump Set'],
    equipmentVerified: true,
    
    // Insurance
    cropInsurance: true,
    insurancePolicy: 'PMFBY/2024/5678',
    insuranceExpiry: '2024-12-31',
    
    // Ratings & Stats
    rating: 4.8,
    totalOrders: 156,
    successfulDeliveries: 152,
    customerRating: 4.9,
    responseRate: '98%',
    verifiedBadges: ['Organic Farmer', 'Premium Supplier', '5+ Years']
  });

  // Customer Profile Data
  const [customerData, setCustomerData] = useState({
    // Personal Info
    name: user?.name || 'Priya Sharma',
    email: user?.email || 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
    dob: '1990-08-22',
    gender: 'Female',
    
    // Company/Business Details
    businessType: 'Restaurant Chain',
    companyName: 'Fresh Bites Pvt Ltd',
    companyRegistration: 'U12345MH2024',
    gstNumber: '27ABCDE1234F1Z5',
    gstVerified: true,
    panNumber: 'ABCDE1234F',
    panVerified: true,
    
    // Business Address
    businessAddress: '456 Food Street, Andheri East',
    businessCity: 'Mumbai',
    businessState: 'Maharashtra',
    businessPincode: '400069',
    deliveryLocations: ['Mumbai', 'Thane', 'Navi Mumbai'],
    
    // Contact Person
    contactPerson: 'Priya Sharma',
    contactDesignation: 'Procurement Manager',
    alternateContact: 'Rahul Mehta',
    
    // Business Documents
    fssaiLicense: 'FSSAI/2024/12345',
    fssaiVerified: true,
    tradeLicense: 'TL/MUM/2024/789',
    tradeVerified: false,
    msmeCertificate: 'UDYAM-MH-01-12345',
    msmeVerified: true,
    
    // Bank Details
    accountNumber: '98765432101',
    ifscCode: 'HDFC0001234',
    bankName: 'HDFC Bank',
    accountVerified: true,
    
    // Business Stats
    monthlyOrderVolume: '500-1000 kg',
    annualTurnover: '₹50 Lakhs - ₹1 Crore',
    yearsInBusiness: '5 years',
    employeeCount: '25-50',
    
    // Preferences
    preferredProducts: ['Organic Vegetables', 'Premium Grains', 'Fresh Fruits'],
    qualityRequirement: 'Premium',
    deliveryFrequency: 'Daily',
    budgetPerOrder: '₹5000 - ₹10000',
    
    // Certifications & Memberships
    certifications: ['ISO 22000', 'HACCP', 'Organic Certified'],
    industryAssociations: ['NRAI', 'FSSAI Registered'],
    
    // Verification Status
    businessVerified: true,
    paymentVerified: true,
    creditScore: 'A+',
    
    // Ratings
    rating: 4.7,
    totalOrders: 89,
    successfulOrders: 86,
    supplierRating: 4.8,
    paymentHistory: 'Excellent'
  });

  useEffect(() => {
    calculateKycScore();
  }, [user?.role, farmerData, customerData]);

  const calculateKycScore = () => {
    if (user?.role === 'farmer') {
      const fields = [
        farmerData.aadharVerified,
        farmerData.panVerified,
        farmerData.accountVerified,
        farmerData.farmSizeVerified,
        farmerData.equipmentVerified,
        farmerData.organicCertified,
        farmerData.cropInsurance,
        farmerData.voterVerified,
        farmerData.dlVerified
      ];
      const verifiedCount = fields.filter(Boolean).length;
      const percentage = (verifiedCount / fields.length) * 100;
      setKycScore(Math.round(percentage));
    } else if (user?.role === 'customer') {
      const fields = [
        customerData.gstVerified,
        customerData.panVerified,
        customerData.fssaiVerified,
        customerData.tradeVerified,
        customerData.msmeVerified,
        customerData.accountVerified,
        customerData.businessVerified,
        customerData.paymentVerified
      ];
      const verifiedCount = fields.filter(Boolean).length;
      const percentage = (verifiedCount / fields.length) * 100;
      setKycScore(Math.round(percentage));
    }
  };

  const getKycEmoji = () => {
    if (kycScore >= 80) return '😊'; // Happy face for high completion
    if (kycScore >= 40) return '🙂'; // Smile face for partial completion
    return '😞'; // Sad face for low completion
  };

  const getKycColor = () => {
    if (kycScore >= 80) return 'text-green-500';
    if (kycScore >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getKycMessage = () => {
    if (kycScore >= 80) return 'Excellent! Your profile is complete';
    if (kycScore >= 40) return 'Good progress! Keep updating your profile';
    return 'Please complete your KYC to unlock all features';
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Cover Photo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-64 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl overflow-hidden mb-20"
        >
          <div className="absolute inset-0 opacity-10">
            {user?.role === 'farmer' ? (
              <div className="absolute bottom-0 left-0 text-white">🌾🌱🌽</div>
            ) : (
              <div className="absolute bottom-0 right-0 text-white">🏢🛒📦</div>
            )}
          </div>
          <button className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-lg text-white hover:bg-white/30 transition-colors">
            <CameraIcon className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Profile Header */}
        <div className="relative -mt-32 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="relative"
            >
              <div className={`w-32 h-32 bg-gradient-to-r ${
                user?.role === 'farmer' ? 'from-green-500 to-emerald-500' : 'from-blue-500 to-cyan-500'
              } rounded-2xl border-4 border-white shadow-xl flex items-center justify-center`}>
                <span className="text-white text-4xl font-bold">
                  {user?.role === 'farmer' ? farmerData.name.charAt(0) : customerData.name.charAt(0)}
                </span>
              </div>
              <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <CameraIcon className="w-4 h-4 text-gray-600" />
              </button>
            </motion.div>

            {/* Name and Role */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">
                {user?.role === 'farmer' ? farmerData.name : customerData.name}
              </h1>
              <p className="text-gray-600 flex items-center mt-1">
                <MapPinIcon className="w-4 h-4 mr-1" />
                {user?.role === 'farmer' ? `${farmerData.city}, ${farmerData.state}` : `${customerData.businessCity}, ${customerData.businessState}`}
              </p>
              <div className="flex items-center space-x-4 mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  user?.role === 'farmer' 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-blue-100 text-blue-600'
                }`}>
                  {user?.role === 'farmer' ? '👨‍🌾 Verified Farmer' : '🛒 Verified Buyer'}
                </span>
                <span className="text-sm text-gray-500">Member since 2024</span>
              </div>
            </div>

            {/* Edit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(!isEditing)}
              className={`px-6 py-3 bg-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 ${
                user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
              }`}
            >
              <PencilIcon className="w-5 h-5" />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </motion.button>
          </div>
        </div>

        {/* KYC Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className={`text-4xl ${getKycColor()}`}>{getKycEmoji()}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">KYC Completion Status</h3>
                <p className="text-sm text-gray-600">{getKycMessage()}</p>
              </div>
            </div>
            <div className="w-full md:w-64">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Profile Complete</span>
                <span className={`text-sm font-bold ${getKycColor()}`}>{kycScore}%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${kycScore}%` }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full ${
                    kycScore >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                    kycScore >= 40 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                    'bg-gradient-to-r from-red-500 to-pink-500'
                  }`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            {['personal', 'documents', 'banking', 'business', 'stats'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 relative font-medium text-sm capitalize transition-colors duration-300 ${
                  activeTab === tab
                    ? user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'personal' && 'Personal Info'}
                {tab === 'documents' && 'Documents & KYC'}
                {tab === 'banking' && 'Banking Details'}
                {tab === 'business' && (user?.role === 'farmer' ? 'Farm Details' : 'Business Info')}
                {tab === 'stats' && 'Statistics'}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      user?.role === 'farmer' ? 'bg-green-600' : 'bg-blue-600'
                    }`}
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Profile Content - Changes based on role and active tab */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + (user?.role || '')}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Personal Information Tab */}
                {activeTab === 'personal' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className={`text-xl font-semibold mb-4 ${
                      user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      Personal Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {user?.role === 'farmer' ? (
                        // Farmer Personal Info
                        <>
                          <InfoField
                            icon={UserIcon}
                            label="Full Name"
                            value={farmerData.name}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={EnvelopeIcon}
                            label="Email"
                            value={farmerData.email}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={PhoneIcon}
                            label="Phone"
                            value={farmerData.phone}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={PhoneIcon}
                            label="Alternate Phone"
                            value={farmerData.alternatePhone}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={CalendarIcon}
                            label="Date of Birth"
                            value={farmerData.dob}
                            editing={isEditing}
                            type="date"
                          />
                          <InfoField
                            icon={UserIcon}
                            label="Gender"
                            value={farmerData.gender}
                            editing={isEditing}
                            type="select"
                            options={['Male', 'Female', 'Other']}
                          />
                          <InfoField
                            icon={MapPinIcon}
                            label="Address"
                            value={farmerData.address}
                            editing={isEditing}
                            colSpan={2}
                          />
                          <InfoField
                            icon={MapPinIcon}
                            label="Village"
                            value={farmerData.village}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={MapPinIcon}
                            label="City"
                            value={farmerData.city}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={MapPinIcon}
                            label="State"
                            value={farmerData.state}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={MapPinIcon}
                            label="Pincode"
                            value={farmerData.pincode}
                            editing={isEditing}
                          />
                        </>
                      ) : (
                        // Customer Personal Info
                        <>
                          <InfoField
                            icon={UserIcon}
                            label="Full Name"
                            value={customerData.name}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={EnvelopeIcon}
                            label="Email"
                            value={customerData.email}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={PhoneIcon}
                            label="Phone"
                            value={customerData.phone}
                            editing={isEditing}
                            verified={true}
                          />
                          <InfoField
                            icon={PhoneIcon}
                            label="Alternate Phone"
                            value={customerData.alternatePhone}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={CalendarIcon}
                            label="Date of Birth"
                            value={customerData.dob}
                            editing={isEditing}
                            type="date"
                          />
                          <InfoField
                            icon={UserIcon}
                            label="Gender"
                            value={customerData.gender}
                            editing={isEditing}
                            type="select"
                            options={['Male', 'Female', 'Other']}
                          />
                          <InfoField
                            icon={BuildingOfficeIcon}
                            label="Designation"
                            value={customerData.contactDesignation}
                            editing={isEditing}
                          />
                          <InfoField
                            icon={UserGroupIcon}
                            label="Alternate Contact"
                            value={customerData.alternateContact}
                            editing={isEditing}
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Documents & KYC Tab */}
                {activeTab === 'documents' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className={`text-xl font-semibold mb-4 ${
                      user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      Documents & KYC
                    </h2>
                    
                    {user?.role === 'farmer' ? (
                      // Farmer Documents
                      <div className="space-y-4">
                        <DocumentRow
                          icon={IdentificationIcon}
                          label="Aadhar Card"
                          number={farmerData.aadharNumber}
                          verified={farmerData.aadharVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentTextIcon}
                          label="PAN Card"
                          number={farmerData.panNumber}
                          verified={farmerData.panVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={IdentificationIcon}
                          label="Voter ID"
                          number={farmerData.voterId}
                          verified={farmerData.voterVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentTextIcon}
                          label="Driving License"
                          number={farmerData.drivingLicense}
                          verified={farmerData.dlVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentCheckIcon}
                          label="Organic Certificate"
                          number={farmerData.organicCertNumber}
                          verified={farmerData.organicCertified}
                          expiry={farmerData.organicExpiry}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={ShieldCheckIcon}
                          label="Crop Insurance"
                          number={farmerData.insurancePolicy}
                          verified={farmerData.cropInsurance}
                          expiry={farmerData.insuranceExpiry}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentTextIcon}
                          label="FPO Membership"
                          number={farmerData.fpoMembership}
                          verified={true}
                          editing={isEditing}
                        />
                      </div>
                    ) : (
                      // Customer Documents
                      <div className="space-y-4">
                        <DocumentRow
                          icon={DocumentTextIcon}
                          label="GST Certificate"
                          number={customerData.gstNumber}
                          verified={customerData.gstVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={IdentificationIcon}
                          label="PAN Card"
                          number={customerData.panNumber}
                          verified={customerData.panVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={ShieldCheckIcon}
                          label="FSSAI License"
                          number={customerData.fssaiLicense}
                          verified={customerData.fssaiVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentCheckIcon}
                          label="Trade License"
                          number={customerData.tradeLicense}
                          verified={customerData.tradeVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={BuildingOfficeIcon}
                          label="MSME Certificate"
                          number={customerData.msmeCertificate}
                          verified={customerData.msmeVerified}
                          editing={isEditing}
                        />
                        <DocumentRow
                          icon={DocumentTextIcon}
                          label="Company Registration"
                          number={customerData.companyRegistration}
                          verified={true}
                          editing={isEditing}
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Banking Details Tab */}
                {activeTab === 'banking' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className={`text-xl font-semibold mb-4 ${
                      user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      Banking Details
                    </h2>
                    
                    {user?.role === 'farmer' ? (
                      // Farmer Banking
                      <div className="space-y-4">
                        <BankRow
                          label="Account Number"
                          value={farmerData.accountNumber}
                          verified={farmerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="IFSC Code"
                          value={farmerData.ifscCode}
                          verified={farmerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="Bank Name"
                          value={farmerData.bankName}
                          verified={farmerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="Branch"
                          value={farmerData.branchName}
                          verified={farmerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="UPI ID"
                          value={farmerData.upiId}
                          verified={true}
                          editing={isEditing}
                        />
                      </div>
                    ) : (
                      // Customer Banking
                      <div className="space-y-4">
                        <BankRow
                          label="Account Number"
                          value={customerData.accountNumber}
                          verified={customerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="IFSC Code"
                          value={customerData.ifscCode}
                          verified={customerData.accountVerified}
                          editing={isEditing}
                        />
                        <BankRow
                          label="Bank Name"
                          value={customerData.bankName}
                          verified={customerData.accountVerified}
                          editing={isEditing}
                        />
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <div>
                            <p className="text-sm text-gray-600">Payment Verified</p>
                            <p className="font-semibold text-gray-900">
                              {customerData.paymentVerified ? 'Verified' : 'Pending'}
                            </p>
                          </div>
                          {customerData.paymentVerified ? (
                            <CheckCircleSolid className="w-6 h-6 text-green-500" />
                          ) : (
                            <ClockIcon className="w-6 h-6 text-yellow-500" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Business/Farm Details Tab */}
                {activeTab === 'business' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className={`text-xl font-semibold mb-4 ${
                      user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {user?.role === 'farmer' ? 'Farm Details' : 'Business Information'}
                    </h2>
                    
                    {user?.role === 'farmer' ? (
                      // Farm Details
                      <div className="space-y-4">
                        <BusinessRow
                          icon={BeakerIcon}
                          label="Farm Size"
                          value={farmerData.farmSize}
                          verified={farmerData.farmSizeVerified}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={BeakerIcon}
                          label="Soil Type"
                          value={farmerData.soilType}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={DocumentTextIcon}
                          label="Soil Test Report"
                          value={farmerData.soilTestReport}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={TruckIcon}
                          label="Water Source"
                          value={farmerData.waterSource}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={TruckIcon}
                          label="Irrigation Type"
                          value={farmerData.irrigationType}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={ChartBarIcon}
                          label="Main Crops"
                          value={farmerData.mainCrops.join(', ')}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={ChartBarIcon}
                          label="Average Yield"
                          value={farmerData.averageYield}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={CalendarIcon}
                          label="Experience"
                          value={farmerData.experience}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={UserGroupIcon}
                          label="Education"
                          value={farmerData.education}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={TruckIcon}
                          label="Equipment Owned"
                          value={farmerData.equipmentOwned.join(', ')}
                          verified={farmerData.equipmentVerified}
                          editing={isEditing}
                        />
                      </div>
                    ) : (
                      // Business Details
                      <div className="space-y-4">
                        <BusinessRow
                          icon={BuildingOfficeIcon}
                          label="Business Type"
                          value={customerData.businessType}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={BuildingOfficeIcon}
                          label="Company Name"
                          value={customerData.companyName}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={MapPinIcon}
                          label="Business Address"
                          value={customerData.businessAddress}
                          verified={true}
                          editing={isEditing}
                          colSpan={2}
                        />
                        <BusinessRow
                          icon={MapPinIcon}
                          label="Delivery Locations"
                          value={customerData.deliveryLocations.join(', ')}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={BanknotesIcon}
                          label="Annual Turnover"
                          value={customerData.annualTurnover}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={UserGroupIcon}
                          label="Years in Business"
                          value={customerData.yearsInBusiness}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={UserGroupIcon}
                          label="Employee Count"
                          value={customerData.employeeCount}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={ShoppingCartIcon}
                          label="Preferred Products"
                          value={customerData.preferredProducts.join(', ')}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={StarIcon}
                          label="Quality Requirement"
                          value={customerData.qualityRequirement}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={DocumentCheckIcon}
                          label="Certifications"
                          value={customerData.certifications.join(', ')}
                          verified={true}
                          editing={isEditing}
                        />
                        <BusinessRow
                          icon={ShieldCheckIcon}
                          label="Credit Score"
                          value={customerData.creditScore}
                          verified={true}
                          editing={isEditing}
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Statistics Tab */}
                {activeTab === 'stats' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className={`text-xl font-semibold mb-4 ${
                      user?.role === 'farmer' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      Performance Statistics
                    </h2>
                    
                    {user?.role === 'farmer' ? (
                      // Farmer Stats
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatCard
                          label="Overall Rating"
                          value={farmerData.rating}
                          suffix="⭐"
                          color="green"
                        />
                        <StatCard
                          label="Total Orders"
                          value={farmerData.totalOrders}
                          color="blue"
                        />
                        <StatCard
                          label="Successful Deliveries"
                          value={farmerData.successfulDeliveries}
                          color="emerald"
                        />
                        <StatCard
                          label="Customer Rating"
                          value={farmerData.customerRating}
                          suffix="⭐"
                          color="yellow"
                        />
                        <StatCard
                          label="Response Rate"
                          value={farmerData.responseRate}
                          color="purple"
                        />
                        <StatCard
                          label="Verified Badges"
                          value={farmerData.verifiedBadges.length}
                          color="indigo"
                        />
                      </div>
                    ) : (
                      // Customer Stats
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatCard
                          label="Rating"
                          value={customerData.rating}
                          suffix="⭐"
                          color="green"
                        />
                        <StatCard
                          label="Total Orders"
                          value={customerData.totalOrders}
                          color="blue"
                        />
                        <StatCard
                          label="Successful Orders"
                          value={customerData.successfulOrders}
                          color="emerald"
                        />
                        <StatCard
                          label="Supplier Rating"
                          value={customerData.supplierRating}
                          suffix="⭐"
                          color="yellow"
                        />
                        <StatCard
                          label="Payment History"
                          value={customerData.paymentHistory}
                          color="purple"
                        />
                        <StatCard
                          label="Monthly Volume"
                          value={customerData.monthlyOrderVolume}
                          color="indigo"
                        />
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column - Quick Stats & Activity */}
          <div className="space-y-6">
            {/* Quick Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`bg-gradient-to-br ${
                user?.role === 'farmer' 
                  ? 'from-green-600 to-emerald-600' 
                  : 'from-blue-600 to-cyan-600'
              } rounded-xl shadow-lg p-6 text-white`}
            >
              <h3 className="text-lg font-semibold mb-4">Quick Overview</h3>
              <div className="space-y-3">
                {user?.role === 'farmer' ? (
                  <>
                    <div className="flex justify-between">
                      <span>Verified Badges</span>
                      <span className="font-bold">{farmerData.verifiedBadges.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Main Crops</span>
                      <span className="font-bold">{farmerData.mainCrops.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Equipment Owned</span>
                      <span className="font-bold">{farmerData.equipmentOwned.length}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span>Business Verified</span>
                      <span className="font-bold">{customerData.businessVerified ? 'Yes' : 'No'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Certifications</span>
                      <span className="font-bold">{customerData.certifications.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Credit Score</span>
                      <span className="font-bold">{customerData.creditScore}</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm text-gray-900">
                        {user?.role === 'farmer' ? `Order #ORD${1234 + i} completed` : `Purchase #PRC${5678 + i} delivered`}
                      </p>
                      <p className="text-xs text-gray-500">{i} hour{i > 1 ? 's' : ''} ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Verification Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Status</h3>
              <div className="space-y-2">
                {user?.role === 'farmer' ? (
                  <>
                    <VerificationItem label="Identity" verified={farmerData.aadharVerified && farmerData.panVerified} />
                    <VerificationItem label="Farm Details" verified={farmerData.farmSizeVerified} />
                    <VerificationItem label="Bank Account" verified={farmerData.accountVerified} />
                    <VerificationItem label="Certifications" verified={farmerData.organicCertified} />
                  </>
                ) : (
                  <>
                    <VerificationItem label="Business" verified={customerData.businessVerified} />
                    <VerificationItem label="GST" verified={customerData.gstVerified} />
                    <VerificationItem label="FSSAI" verified={customerData.fssaiVerified} />
                    <VerificationItem label="Bank Account" verified={customerData.accountVerified} />
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const InfoField = ({ icon: Icon, label, value, editing, verified, type, options, colSpan }) => (
  <div className={`space-y-1 ${colSpan ? 'md:col-span-2' : ''}`}>
    <div className="flex items-center text-gray-600 text-sm">
      <Icon className="w-4 h-4 mr-1" />
      <span>{label}</span>
      {verified && <CheckCircleSolid className="w-4 h-4 text-green-500 ml-1" />}
    </div>
    {editing ? (
      type === 'select' ? (
        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
          {options.map(opt => (
            <option key={opt} value={opt} selected={opt === value}>{opt}</option>
          ))}
        </select>
      ) : type === 'date' ? (
        <input
          type="date"
          defaultValue={value}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      ) : (
        <input
          type="text"
          defaultValue={value}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      )
    ) : (
      <p className="text-gray-900 font-medium">{value}</p>
    )}
  </div>
);

const DocumentRow = ({ icon: Icon, label, number, verified, expiry, editing }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
    <div className="flex items-center space-x-3">
      <Icon className="w-5 h-5 text-gray-600" />
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-xs text-gray-600">{number}</p>
        {expiry && <p className="text-xs text-gray-500">Expires: {expiry}</p>}
      </div>
    </div>
    <div className="flex items-center space-x-2">
      {verified ? (
        <CheckCircleSolid className="w-5 h-5 text-green-500" />
      ) : (
        <ClockIcon className="w-5 h-5 text-yellow-500" />
      )}
      {editing && (
        <button className="text-blue-600 hover:text-blue-700">
          <PencilIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

const BankRow = ({ label, value, verified, editing }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
    <div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
    <div className="flex items-center space-x-2">
      {verified ? (
        <CheckCircleSolid className="w-5 h-5 text-green-500" />
      ) : (
        <ClockIcon className="w-5 h-5 text-yellow-500" />
      )}
      {editing && (
        <button className="text-blue-600 hover:text-blue-700">
          <PencilIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

const BusinessRow = ({ icon: Icon, label, value, verified, editing, colSpan }) => (
  <div className={`flex items-start space-x-3 p-3 bg-gray-50 rounded-lg ${colSpan ? 'md:col-span-2' : ''}`}>
    <Icon className="w-5 h-5 text-gray-600 mt-1" />
    <div className="flex-1">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">{label}</p>
        {verified && <CheckCircleSolid className="w-4 h-4 text-green-500" />}
      </div>
      <p className="font-semibold text-gray-900">{value}</p>
      {editing && (
        <button className="mt-1 text-blue-600 hover:text-blue-700 text-sm">
          Update Information
        </button>
      )}
    </div>
  </div>
);

const StatCard = ({ label, value, suffix, color }) => {
  const colors = {
    green: 'from-green-50 to-green-100 text-green-600',
    blue: 'from-blue-50 to-blue-100 text-blue-600',
    emerald: 'from-emerald-50 to-emerald-100 text-emerald-600',
    yellow: 'from-yellow-50 to-yellow-100 text-yellow-600',
    purple: 'from-purple-50 to-purple-100 text-purple-600',
    indigo: 'from-indigo-50 to-indigo-100 text-indigo-600'
  };

  return (
    <div className={`p-4 bg-gradient-to-r ${colors[color]} rounded-lg`}>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-bold">{value}{suffix}</p>
    </div>
  );
};

const VerificationItem = ({ label, verified }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm text-gray-600">{label}</span>
    {verified ? (
      <span className="flex items-center text-green-600">
        <CheckCircleSolid className="w-4 h-4 mr-1" />
        Verified
      </span>
    ) : (
      <span className="flex items-center text-yellow-600">
        <ClockIcon className="w-4 h-4 mr-1" />
        Pending
      </span>
    )}
  </div>
);

export default ProfilePage;