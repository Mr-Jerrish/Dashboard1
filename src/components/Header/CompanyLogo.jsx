// import React from 'react'
// import Logo from '../Images/Whydigit.jpg'

// const CompanyLogo = () => {
//   return (
//     <div className='flex flex-row gap-3 items-center justify-center'>
//       <img 
//         src={Logo} 
//         alt="WhyDigit Logo" 
//         className='h-12 w-12 object-contain' 
//       />
//       <div className='flex flex-col gap-1 items-center'>
//         <h3 className='text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 dark:text-white whitespace-nowrap'>
//           WhyDigit System Private Limited
//         </h3>
//         <span className='text-xs  text-gray-600 dark:text-gray-300 px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md'>
//           2025 - BANGALORE
//         </span>
//       </div>
//     </div>
//   )
// }

// export default CompanyLogo

import React from 'react'
import Logo from '../Images/Whydigit.jpg'

const CompanyLogo = () => {
  return (
    <div className='flex flex-row gap-2 sm:gap-3 items-center justify-center'>
      <img 
        src={Logo} 
        alt="WhyDigit Logo" 
        className='h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 object-contain' 
      />
      <div className='flex flex-col gap-0.5 items-center sm:gap-1 '>
        <h3 className='text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 dark:text-white whitespace-nowrap leading-tight'>
         WhyDigit System Private Limited
        </h3>
        <span className='text-[10px] xs:text-xs text-gray-600 dark:text-gray-300 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-100 dark:bg-gray-700 rounded-md leading-tight'>
          2025 - BANGALORE
        </span>
      </div>
    </div>
  )
}

export default CompanyLogo