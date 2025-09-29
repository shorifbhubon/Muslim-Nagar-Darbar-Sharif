import React, { useState, useEffect } from 'react';
import { Clock, Sun, Sunset, Moon, Star } from 'lucide-react';

const PrayerTimes = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const prayers = [
    {
      name: 'ফজর',
      time: '৫:২০',
      icon: <Star className="w-5 h-5" />,
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'from-indigo-50 to-purple-50'
    },
    {
      name: 'যোহর',
      time: '১২:১৫',
      icon: <Sun className="w-5 h-5" />,
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      name: 'আসর',
      time: '৩:৪৫',
      icon: <Sun className="w-5 h-5" />,
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50'
    },
    {
      name: 'মাগরিব',
      time: '৬:১০',
      icon: <Sunset className="w-5 h-5" />,
      color: 'from-pink-500 to-rose-600',
      bgColor: 'from-pink-50 to-rose-50'
    },
    {
      name: 'এশা',
      time: '৭:৩৫',
      icon: <Moon className="w-5 h-5" />,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'from-blue-50 to-indigo-50'
    }
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('bn-BD', { 
      hour12: true, 
      hour: 'numeric', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <section id="prayer" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
            নামাজের সময়সূচি
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
          
          {/* Current Time Display */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-2xl inline-block mb-8 shadow-lg">
            <div className="flex items-center justify-center space-x-3">
              <Clock className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">বর্তমান সময়</p>
                <p className="text-2xl font-bold">{formatTime(currentTime)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {prayers.map((prayer, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${prayer.bgColor} rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-opacity-20`}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${prayer.color} rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg`}>
                {prayer.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {prayer.name}
              </h3>
              
              <p className="text-2xl font-bold text-gray-700 mb-2">
                {prayer.time}
              </p>
              
              <p className="text-sm text-gray-600">
                আমিন
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-10 max-w-4xl mx-auto border border-emerald-100">
            <h3 className="text-2xl font-bold text-emerald-800 mb-6">
              জামায়াতের সাথে নামাজ আদায় করুন
            </h3>
            <p className="text-emerald-600 mb-6 leading-relaxed">
              সকল নামাজ জামায়াতের সাথে আদায় করা হয়। আপনিও আমাদের সাথে যুক্ত হয়ে 
              আল্লাহর ঘরে নামাজ আদায় করুন এবং সওয়াবের অংশীদার হন।
            </p>
            <div className="text-emerald-700 font-semibold">
              "যে ব্যক্তি জামায়াতের সাথে নামাজ পড়ে, তার জন্য রয়েছে ২৭ গুণ বেশি সওয়াব" - হাদিস
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrayerTimes;