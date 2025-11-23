// import React from 'react'
// import { User } from 'lucide-react'

// const UserButton = () => {
//   return (
//     <div className="flex items-center space-x-2 sm:space-x-3">
//       <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
//         <User className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//       </div>
     
//     </div>
//   )
// }

// export default UserButton

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Settings, 
  LogOut, 
  ChevronDown, 
  Mail, 
  User as UserIcon,
  CreditCard,
  HelpCircle,
  Shield,
  Bell,
  Globe,
  Moon,
  Sun
} from 'lucide-react';

const UserButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState('main'); // 'main', 'settings'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setActiveView('main');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    setActiveView('main');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // You can integrate this with your theme context
    console.log('Dark mode:', !isDarkMode);
  };

  const userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Administrator',
    status: 'Active',
    avatar: null, // You can replace with actual avatar URL
    joinDate: 'Jan 15, 2024'
  };

  const mainMenuItems = [
    {
      icon: UserIcon,
      label: 'My Profile',
      description: 'View and edit your profile',
      action: () => console.log('Profile clicked')
    },
    {
      icon: Settings,
      label: 'Account Settings',
      description: 'Manage your account preferences',
      action: () => setActiveView('settings')
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Configure notification settings',
      action: () => console.log('Notifications clicked')
    },
    {
      icon: CreditCard,
      label: 'Billing & Plans',
      description: 'Manage subscription and billing',
      action: () => console.log('Billing clicked')
    }
  ];

  const settingsMenuItems = [
    {
      icon: Globe,
      label: 'Language',
      value: 'English',
      action: () => console.log('Language settings')
    },
    {
      icon: isDarkMode ? Sun : Moon,
      label: 'Dark Mode',
      value: isDarkMode ? 'On' : 'Off',
      action: toggleDarkMode
    },
    {
      icon: Shield,
      label: 'Privacy',
      value: 'Configure',
      action: () => console.log('Privacy settings')
    }
  ];

  // const secondaryMenuItems = [
  //   {
  //     icon: HelpCircle,
  //     label: 'Help & Support',
  //     action: () => console.log('Help clicked')
  //   }
  // ];

  const renderMainView = () => (
    <>
      {/* User Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              {userData.avatar ? (
                <img 
                  src={userData.avatar} 
                  alt={userData.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
              ) : (
                <User className="w-7 h-7 text-white" />
              )}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg truncate">
              {userData.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 truncate">
              {userData.email}
            </p>
            <div className="flex items-center space-x-2 mt-1">
              <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full font-medium shadow-sm">
                {userData.role}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                • {userData.status}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Member since {userData.joinDate}
            </p>
          </div>
        </div>
      </div>

      {/* Main Menu Items */}
      <div className="py-2">
        {mainMenuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            onClick={item.action}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 group"
          >
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-800 transition-colors shadow-sm">
              <item.icon className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {item.label}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {item.description}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 transform -rotate-90" />
          </motion.button>
        ))}
      </div>

      {/* Secondary Menu Items */}
      {/* <div className="py-2 border-t border-gray-200 dark:border-gray-700">
        {secondaryMenuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (index + mainMenuItems.length) * 0.05 }}
            onClick={item.action}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 group"
          >
            <item.icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {item.label}
            </span>
          </motion.button>
        ))}
      </div> */}
    </>
  );

  const renderSettingsView = () => (
    <>
      {/* Settings Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveView('main')}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400 transform rotate-90" />
          </button>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">
              Settings
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Manage your preferences
            </p>
          </div>
        </div>
      </div>

      {/* Settings Items */}
      <div className="py-2">
        {settingsMenuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={item.action}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200 group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-800 transition-colors">
                <item.icon className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </div>
              <span className="font-medium text-gray-900 dark:text-white text-sm">
                {item.label}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                {item.value}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 transform -rotate-90" />
            </div>
          </motion.button>
        ))}
      </div>
    </>
  );

  return (
    <div className="relative" ref={dropdownRef}>
      {/* User Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={toggleDropdown}
        className="flex items-center space-x-2 sm:space-x-3 p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 group border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
      >
        {/* Avatar */}
        <div className="relative">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-all">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
        </div>

        {/* User Info */}
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
            {userData.name}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
            {userData.role}
          </p>
        </div>

        {/* Chevron Icon */}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="hidden sm:block"
        >
          <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
          >
            {activeView === 'main' ? renderMainView() : renderSettingsView()}

            {/* Sign Out Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-sm hover:shadow-md group">
                <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-sm">Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-10 z-40"
            onClick={() => {
              setIsOpen(false);
              setActiveView('main');
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserButton;