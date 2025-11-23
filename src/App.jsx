// import Header from './components/Header/Header.jsx'
// import Sidebar from './components/Sidebar/Sidebar.jsx'
// function App() {
//   return (
//     <>
//       <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition">
//         <Header />
//         <Sidebar />
//         {/* Main content with padding-top to account for fixed header */}
//         <div className="p-6 text-gray-900 dark:text-gray-100 pt-16"> 
//           {/* Your main content here */}
//         </div>
//       </div>
//     </>
//   )
// }

// export default App

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './components/pages/Dashboard';
import Country from './components/pages/employees/Country';
// import State from './pages/employee/State';
// import Religion from './pages/employee/Religion';

function App() {
  return (
  
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="employees">
              <Route path="country" element={<Country />} />
              {/* <Route path="state" element={<State />} /> */}
              {/* <Route path="religion" element={<Religion />} /> */}
            </Route>
          </Route>
        </Routes>
      </Router>
  
  );
}

export default App;