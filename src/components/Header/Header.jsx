  // import React from 'react'
  // import { motion } from "framer-motion"
  // import { useTheme } from "../context/ThemeContext"
  // import LogoSection from './LogoSection'
  // import Searchbox from './Searchbox'
  // import CompanyLogo from './CompanyLogo'
  // import Notifications from './Notifications'
  // import Global from './Global'
  // import User from './User'
  // import { Sun, Moon } from 'lucide-react';
  // const Header = () => {
  //   const { isDark, toggleTheme } = useTheme()
    
  //   return (
  //     <motion.header
  //       initial={{ y: -30, opacity: 0 }}
  //       animate={{ y: 0, opacity: 1 }}
  //       transition={{ duration: 0.6 }}
  //       className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-2 flex  md:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-900 shadow-lg border-b border-gray-200 dark:border-gray-700"
  //     >
  //       {/* Left: Logo */}
  //       <div className="flex-shrink-0">
  //         <LogoSection />
  //       </div>
        
  //       {/* Center: Search Box */}
  //       <div className="flex-1  md:max-w-xs">
  //         <Searchbox />
  //       </div>
        
  //       {/* Right: Company Logo & Theme Toggle */}
  //       <div className="flex items-center gap-10">
  //         <div className="hidden lg:block">
  //           <CompanyLogo />
  //         </div>
  //         <div className='flex felx-row gap-3 items-center justify-center'>
  //           <button 
  //           onClick={toggleTheme}
  //         className="px-1 py-1 md:px-2 md:py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200"
  //           aria-label="Toggle theme"
  //         >
  //             {isDark ? (
  //             <Moon  className="dark:text-white w-3 h-3 md:w-4 md:h-4 "/>
  //           ) : (
  //             <Sun  className="dark:text-white w-3 h-3 md:w-4 md:h-4 "/>
  //           )}
  //         </button>
    
  //           <Notifications />
  //           <Global />
  //           <User />
  //         </div>
  //         {/* Theme Toggle Button */}
        
          
  //       </div>
  //     </motion.header>
  //   )
  // }

  // export default Header

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Button from '../commonfile/Button';
import User from '../Header/User';
import Notifications from '../Header/Notifications';
import Global from '../Header/Global';
import CompanyLogo from './CompanyLogo';
import LogoSection from './LogoSection';
import Searchbox from './Searchbox';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="
        bg-white dark:bg-gray-800 
        px-3 py-2
        sticky top-0 z-40
        border-b border-gray-200 dark:border-gray-700
      "
    >
      {/* Main Header Row */}
      <div className="flex items-center justify-between">
        {/* Left Section - Logo and Mobile Menu */}
        <div className="flex items-center space-x-4">
          <LogoSection />
        </div>
        <Searchbox 
          showMobileSearch={showMobileSearch} 
          setShowMobileSearch={setShowMobileSearch} 
        />
        {/* Company Logo - Hidden on mobile, visible on medium screens and up */}
        <div className='hidden md:block flex-shrink-0'>
          <CompanyLogo />
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Mobile Search Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className="sm:hidden rounded-full"
          >
            <Search className="w-4 h-4"  />
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="rounded-full"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>

          {/* Notifications */}
          <Notifications />
          
          {/* Globe Parameter */}
          <Global />
          
          {/* User Profile */}
          <User />
        </div>
      </div>

    </motion.header>
  );
};

export default Header;