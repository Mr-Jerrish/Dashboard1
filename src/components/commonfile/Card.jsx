import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  onClick,
  ...props 
}) => {
  return (
    <motion.div
      className={`
        bg-white dark:bg-gray-800 
        rounded-lg shadow-sm 
        border border-gray-200 dark:border-gray-700
        transition-all duration-200
        ${hover ? 'hover:shadow-md hover:scale-[1.02] cursor-pointer' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -2 } : {}}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;