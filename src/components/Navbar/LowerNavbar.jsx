import React, { useState, useEffect, useRef } from 'react';
import { FaHamburger, FaTimes } from 'react-icons/fa'; 
import { FaCaretDown } from 'react-icons/fa6'; 
import Logo from '../../pic/logo.png';

const DropdownLinks = [
  { id: 1, name: 'Trending Products', link: '/#' },
  { id: 2, name: 'Best Selling', link: '/#' },
  { id: 3, name: 'Top Rated', link: '/#' },
];

const LowerNavbar = () => {
  const [nav, setNav] = useState(true);  // Controls the navbar state (open/close)
  const navbarRef = useRef(null);  // Reference to the navbar container

  const handleNavbar = () => {
    setNav(!nav);
  };

  // Close the navbar if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setNav(true);  // Close the navbar if click is outside
      }
    };

    // Attach the event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup the event listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className='mx-auto'>
      <div className="text-center justify-between flex items-center h-10 max-w-[1240px] m-auto px-4">
        
        {/* Logo */}
        <div className='block md:hidden'>
          <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
            <img src={Logo} alt="Logo" className="w-10" />
            Shopsy
          </a>
        </div>

        {/* Desktop Navigation */}
        <ul className="md:flex hidden md:mx-auto">
          <li className="p-4 hover:text-primary cursor-pointer durat-200 font-bold">Home</li>
          <li className="p-4 hover:text-primary cursor-pointer durat-200 font-bold">Top Rated</li>
          <li className="p-4 hover:text-primary cursor-pointer durat-200 font-bold">Kids Wear</li>
          <li className="p-4 hover:text-primary cursor-pointer durat-200 font-bold">Men's Wear</li>
          <li className="p-4 hover:text-primary cursor-pointer durat-200 font-bold">Electronics</li>
          
          {/* Dropdown Menu */}
          <li className="group relative cursor-pointer">
            <a href="#" className="flex items-center gap-[2px] py-2">
              <span className='font-bold mt-2 hover:text-primary'>Trending Products</span>
              <span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180 mt-3" />
              </span>
            </a>
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        {/* Mobile Hamburger Icon */}
        <div onClick={handleNavbar} className='block md:hidden'>
          {!nav ? (
            <FaTimes size={30} className='cursor-pointer' />
          ) : (
            <FaHamburger size={30} className='cursor-pointer' />
          )}
        </div>

        {/* Mobile Navbar (Side Menu) */}
        <div
          ref={navbarRef}
          className={!nav ? 'fixed top-[90px] w-[100%] mx-auto border-r border-r-gray-900 h-screen/2 bg-Tertiary dark:bg-primary/60 block md:hidden' : 'fixed left-[-100%]'}
        >
          <ul className="p-4 uppercase text-center text-white">
            <li className="p-4 hover:text-primary cursor-pointer durat-200">Home</li>
            <li className="p-4 hover:text-primary cursor-pointer durat-200">Top Rated</li>
            <li className="p-4 hover:text-primary cursor-pointer durat-200">Kids Wear</li>
            <li className="p-4 hover:text-primary cursor-pointer durat-200">Men's Wear</li>
            <li className="p-4 hover:text-primary cursor-pointer durat-200">Electronics</li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default LowerNavbar;
