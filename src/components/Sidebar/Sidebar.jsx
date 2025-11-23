// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   LayoutDashboard, 
//   Users, 
//   Globe, 
//   MapPin, 
//   Calendar,
//   ChevronRight
// } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';


// const menuItems = [
//   {
//     name: 'Dashboard',
//     icon: LayoutDashboard,
//     path: '/'
//   },
//   {
//     name: 'Employee',
//     icon: Users,
//     path: '/employee',
//     submenu: [
//       { name: 'Country', icon: Globe, path: '/employee/country' },
//       { name: 'State', icon: MapPin, path: '/employee/state' },
//       { name: 'Religion', icon: Calendar, path: '/employee/religion' }
//     ]
//   }
// ];

// const SidebarItem = ({ item, isActive, isExpanded, hasSubmenu, onToggle, onClick }) => {
//   const Icon = item.icon;
  
//   return (
//     <div className="mb-1">
//       <motion.div
//         className={`
//           flex items-center  ${
//             isExpanded ? 'justify-between' : 'justify-center'
//           }
//           px-2 py-1
//           rounded-lg
//           cursor-pointer
//           transition-all duration-200
//           ${
//             isActive
//               ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
//               : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
//           }
//         `}
//         // whileHover={{ x: 4 }}
//         onClick={hasSubmenu ? onToggle : () => onClick(item.path)}
//       >
//         <div className="flex items-center space-x-2">
//           <Icon className="w-5 h-5" />
//           <AnimatePresence>
//             {isExpanded && (
//               <motion.span
//                 initial={{ opacity: 0, width: 0 }}
//                 animate={{ opacity: 1, width: 'auto' }}
//                 exit={{ opacity: 0, width: 0 }}
//                 className="whitespace-nowrap font-medium"
//               >
//                 {item.name}
//               </motion.span>
//             )}
//           </AnimatePresence>
//         </div>
        
//         {hasSubmenu && (
//           <motion.div
//             animate={{ rotate: isActive ? 90 : 0 }}
//             transition={{ duration: 0.2 }}
//           >
//             <ChevronRight className="w-4 h-4" />
//           </motion.div>
//         )}
//       </motion.div>

//       {/* Submenu */}
//       <AnimatePresence>
//         {hasSubmenu && isActive && (
//           <motion.div
//             // initial={{ height: 0, opacity: 0 }}
//             // animate={{ height: 'auto', opacity: 1 }}
//             // exit={{ height: 0, opacity: 0 }}
//             className="ml-2 mt-1 space-y-0 overflow-hidden"
//           >
//             {item.submenu.map((subItem) => (
//               <SubMenuItem 
//                 key={subItem.path} 
//                 item={subItem} 
//                 isExpanded={isExpanded}
//                 onClick={onClick}
//               />
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// const SubMenuItem = ({ item, isExpanded, onClick }) => {
//   const location = useLocation();
//   const Icon = item.icon;
//   const isActive = location.pathname === item.path;

//   return (
//     <motion.div
//       className={`
//         flex items-center space-x-3
//         px-2 py-1
//         rounded-lg
//         cursor-pointer
//         text-sm
//         transition-all duration-200
//         ${
//           isActive
//             ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
//             : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
//         }
//       `}
//       // whileHover={{ x: 4 }}
//       onClick={() => onClick(item.path)}
//     >
//       <Icon className="w-4 h-4" />
//       <AnimatePresence>
//         {isExpanded && (
//           <motion.span
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="whitespace-nowrap"
//           >
//             {item.name}
//           </motion.span>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// };

// const Sidebar = () => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleItemClick = (path) => {
//     navigate(path);
//   };

//   const handleMenuToggle = (itemName) => {
//     setActiveMenu(activeMenu === itemName ? null : itemName);
//   };

//   const isItemActive = (item) => {
//     if (item.path === '/') {
//       return location.pathname === '/';
//     }
//     return location.pathname.startsWith(item.path) || 
//            item.submenu?.some(sub => sub.path === location.pathname);
//   };

//   return (
//     <motion.div
//       className={`
//         bg-white dark:bg-gray-800 
//         // border-r border-gray-200 dark:border-gray-700
//         h-screen
//         sticky top-0
//         flex flex-col
//         transition-all duration-300
//         ${isExpanded ? 'w-64' : 'w-20'}
//       `}
//       onMouseEnter={() => setIsExpanded(true)}
//       onMouseLeave={() => setIsExpanded(false)}
//       initial={false}
//       animate={{ width: isExpanded ? 250 : 75 }}
//     >
//       {/* Navigation */}
//       <nav className="flex-1 p-2">
//         <div className="space-y-2">
//           {menuItems.map((item) => (
//             <SidebarItem
//               key={item.path}
//               item={item}
//               isActive={activeMenu === item.name || isItemActive(item)}
//               isExpanded={isExpanded}
//               hasSubmenu={item.submenu}
//               onToggle={() => handleMenuToggle(item.name)}
//               onClick={handleItemClick}
//             />
//           ))}
//         </div>
//       </nav>
//     </motion.div>
//   );
// };

// export default Sidebar;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import menuItems from './MenuItems'; 

const SidebarItem = ({ item, isActive, isExpanded, hasSubmenu, onToggle, onClick }) => {
  const Icon = item.icon;
  
  return (
    <div className="mb-1">
      <motion.div
        className={`
          flex items-center  ${
            isExpanded ? 'justify-between' : 'justify-center'
          }
          px-2 py-1
          rounded-lg
          cursor-pointer
          transition-all duration-200
          ${
            isActive
              ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }
        `}
        onClick={hasSubmenu ? onToggle : () => onClick(item.path)}
      >
        <div className="flex items-center space-x-2">
          <Icon className="w-5 h-5" />
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="whitespace-nowrap font-medium"
              >
                {item.name}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        
        {hasSubmenu && (
          <motion.div
            animate={{ rotate: isActive ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-4 h-4" />
          </motion.div>
        )}
      </motion.div>

      {/* Submenu */}
      <AnimatePresence>
        {hasSubmenu && isActive && (
          <motion.div
            className="ml-2 mt-1 space-y-0 overflow-hidden"
          >
            {item.submenu.map((subItem) => (
              <SubMenuItem 
                key={subItem.path} 
                item={subItem} 
                isExpanded={isExpanded}
                onClick={onClick}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SubMenuItem = ({ item, isExpanded, onClick }) => {
  const location = useLocation();
  const Icon = item.icon;
  const isActive = location.pathname === item.path;

  return (
    <motion.div
      className={`
        flex items-center space-x-3
        px-2 py-1
        rounded-lg
        cursor-pointer
        text-sm
        transition-all duration-200
        ${
          isActive
            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
            : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
        }
      `}
      onClick={() => onClick(item.path)}
    >
      <Icon className="w-4 h-4" />
      <AnimatePresence>
        {isExpanded && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="whitespace-nowrap"
          >
            {item.name}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleItemClick = (path) => {
    navigate(path);
  };

  const handleMenuToggle = (itemName) => {
    setActiveMenu(activeMenu === itemName ? null : itemName);
  };

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path) || 
           item.submenu?.some(sub => sub.path === location.pathname);
  };

  return (
    <motion.div
      className={`
        bg-white dark:bg-gray-800 
        h-screen
        sticky top-0
        flex flex-col
        transition-all duration-300
        ${isExpanded ? 'w-64' : 'w-20'}
      `}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      initial={false}
      animate={{ width: isExpanded ? 250 : 75 }}
    >
      {/* Navigation */}
      <nav className="flex-1 p-2">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.path}
              item={item}
              isActive={activeMenu === item.name || isItemActive(item)}
              isExpanded={isExpanded}
              hasSubmenu={item.submenu}
              onToggle={() => handleMenuToggle(item.name)}
              onClick={handleItemClick}
            />
          ))}
        </div>
      </nav>
    </motion.div>
  );
};

export default Sidebar;
