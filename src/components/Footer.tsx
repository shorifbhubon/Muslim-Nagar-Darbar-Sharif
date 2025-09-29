import React from 'react';
import { Fuel as Mosque, Heart, Star, Phone, Mail, MapPin } from 'lucide-react';
import { FaMosque } from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-emerald-800 to-teal-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Institution Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center">
             <FaMosque className="w-7 h-7 text-yellow-400 drop-shadow-md" />
            </div>
              <div>
                <h3 className="text-2xl font-bold">মুসলিম নগর</h3>
                <p className="text-emerald-200">দরবার শরীফ</p>
              </div>
            </div>
            
            <p className="text-emerald-100 leading-relaxed mb-6 max-w-md">
              আল্লাহর রহমতে এবং রাসূলের (সাঃ) আদর্শে পথপ্রদর্শিত একটি আধ্যাত্মিক প্রতিষ্ঠান। 
              সুফীবাদের শিক্ষায় অনুপ্রাণিত হয়ে মানবজাতির কল্যাণে নিবেদিত।
            </p>
            
            <div className="flex items-center space-x-2 text-emerald-200">
              <Heart className="w-4 h-4" />
              <span className="text-sm">"আল্লাহর সন্তুষ্টি অর্জনই আমাদের লক্ষ্য"</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <Star className="w-5 h-5 text-emerald-400" />
              <span>দ্রুত লিংক</span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-emerald-200 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  <span>প্রধান পাতা</span>
                </a>
              </li>
              <li>
                <a href="#about" className="text-emerald-200 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  <span>আমাদের পরিচয়</span>
                </a>
              </li>
              <li>
                <a href="#programs" className="text-emerald-200 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  <span>কার্যক্রমসমূহ</span>
                </a>
              </li>
              <li>
                <a href="#prayer" className="text-emerald-200 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  <span>নামাজের সময়</span>
                </a>
              </li>
              <li>
                <a href="#events" className="text-emerald-200 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  <span>অনুষ্ঠানাদি</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">যোগাযোগ</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-emerald-100">মুসলিম নগর</p>
                  <p className="text-emerald-200 text-sm">ঢাকা-১২০৭, বাংলাদেশ</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-emerald-100">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                  <p className="text-emerald-200 text-sm">+৮৮০ ১৮১২-৩৪৫৬৭৮</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-emerald-100">info@muslimnogor.org</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-emerald-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-emerald-200 text-sm">
                © ২০২৪ মুসলিম নগর দরবার শরীফ। সর্বস্বত্ব সংরক্ষিত।
              </p>
              <p className="text-emerald-300 text-xs mt-1">
                "বিসমিল্লাহির রহমানির রহিম"
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-emerald-200 text-sm">নিয়মিত দর্শনার্থী</p>
                <p className="text-emerald-400 font-bold">১০০০+</p>
              </div>
              <div className="w-px h-8 bg-emerald-600"></div>
              <div className="text-center">
                <p className="text-emerald-200 text-sm">সেবা গ্রহীতা</p>
                <p className="text-emerald-400 font-bold">৫০০০+</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;