// import React from 'react'
// import { Search } from 'lucide-react'

// const Searchbox = () => {
//   return (
//     <div className="relative max-w-xs">
//       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//         <Search className="h-5 w-5 text-gray-400" />
//       </div>
//       <input
//         type="text"
//         placeholder="Search"
//         className="w-full pl-10 pr-4 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//       />
//     </div>
//   )
// }

// export default Searchbox

import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const Searchbox = ({ showMobileSearch, setShowMobileSearch }) => {
  return (
    <>
      {/* Desktop Search Box */}
      <div className="hidden sm:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            className="
              w-full pl-10 pr-4 py-1
              bg-gray-100 dark:bg-gray-700
              border border-gray-200 dark:border-gray-600
              dark:text-white
              rounded-lg
              text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
              transition-colors duration-200
            "
          />
        </div>
      </div>

      {/* Mobile Search Box - Animated */}
      {showMobileSearch && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="sm:hidden absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-3 py-2"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              className="
                w-full pl-10 pr-4 py-1
                bg-gray-100 dark:bg-gray-700
                border border-gray-200 dark:border-gray-600
                dark:text-white
                rounded-lg
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
                transition-colors duration-200
              "
              autoFocus
            />
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Searchbox;