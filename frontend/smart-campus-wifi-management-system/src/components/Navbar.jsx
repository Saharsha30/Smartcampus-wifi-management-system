import React from 'react';
import { FiLogOut } from 'react-icons/fi';
import {useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate()

  function HandleLogout(){
      navigate("/login")
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side: Logo and Navigation */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img src="https://lnmiit.ac.in/wp-content/uploads/2023/07/cropped-LNMIIT-Logo-Transperant-Background-e1699342125845.png"  className="h-13 w-auto"  alt="" />
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#" className="bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard
                </a>
                <a href="#" className="text-gray-500 hover:bg-gray-200 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">
                  Access Points
                </a>
                <a href="#" className="text-gray-500 hover:bg-gray-200 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">
                  Analytics
                </a>
              </div>
            </div>
          </div>

         
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
           

           
              <a 
                onClick={HandleLogout}
                className="ml-4 flex items-center bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <FiLogOut  className="mr-2 h-5 w-5" />
                Logout
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;