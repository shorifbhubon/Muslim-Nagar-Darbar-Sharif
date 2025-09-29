import React, { useState } from 'react';
import { Menu, X, Fuel as Mosque } from 'lucide-react';
import { FaMosque } from "react-icons/fa6";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'প্রধান', href: '#home' },
    { name: 'পরিচয়', href: '#about' },
    { name: 'কার্যক্রম', href: '#programs' },
    { name: 'নামাজের সময়', href: '#prayer' },
    { name: 'অনুষ্ঠান', href: '#events' },
    { name: 'যোগাযোগ', href: '#contact' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center">
           <FaMosque className="w-7 h-7 text-yellow-400 drop-shadow-md" />
          </div>
            <div>
              <h1 className="text-xl font-bold text-emerald-800">মুসলিম নগর দরবার শরীফ</h1>
      
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors duration-200 hover:border-b-2 hover:border-emerald-600 pb-1"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-emerald-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-emerald-700 hover:text-emerald-900 font-medium py-2 px-4 rounded-lg hover:bg-emerald-50 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;