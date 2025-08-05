'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { FiMenu, FiX } from 'react-icons/fi';
import Link from 'next/link';


const Navbar = ({ image1 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex justify-between items-center">

        <div>
          {image1 && (
            <Image
              src={image1}
              alt="Centaurus Academy Logo"
              className="w-[150px] sm:w-[200px] h-auto object-contain"
            />
          )}
        </div>

        <div className="hidden md:flex items-center bg-gray-100 border border-gray-300 rounded-full px-4 py-2 w-[360px] shadow-sm">
          <CiSearch className="text-gray-500 text-xl mr-2" />
          <input
            type="search"
            placeholder="Search for courses..."
            className="w-full bg-transparent outline-none text-gray-700 text-sm placeholder-gray-500"
          />
        </div>

        
        <div className="hidden md:flex items-center gap-x-6 text-sm font-medium text-gray-800">
          <Link href="/courses" className="hover:text-blue-700 transition">Courses</Link>
          <Link href="/blog" className="hover:text-blue-700 transition">Blog</Link>
          <Link href="/contact" className="hover:text-blue-700 transition">Contact</Link>
          <Link href="/" className="hover:text-blue-700 transition">Pricing</Link>
          <Link href="/signup" className="bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition">
            Sign up
          </Link>
        </div>

        
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Links */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 border-t border-gray-200">
          <div className="flex flex-col gap-4 text-sm font-medium text-gray-800">
            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-full px-4 py-2 shadow-sm">
              <CiSearch className="text-gray-500 text-xl mr-2" />
              <input
                type="search"
                placeholder="Search for courses..."
                className="w-full bg-transparent outline-none text-gray-700 text-sm placeholder-gray-500"
              />
            </div>
            <Link href="/" className="hover:text-blue-700 transition">Courses</Link>
            <Link href="/" className="hover:text-blue-700 transition">Blog</Link>
            <Link href="/" className="hover:text-blue-700 transition">Contact</Link>
            <Link href="/" className="hover:text-blue-700 transition">Pricing</Link>
            <button className="bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition w-full">
              Sign up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
