import React from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-teal-50 to-amber-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Decorative Elements */}
          <div className="flex justify-center items-center space-x-4 mb-8">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <Star className="w-8 h-8 text-emerald-600" />
            <Sparkles className="w-6 h-6 text-amber-500" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-emerald-800 mb-6 leading-tight">
            মুসলিম নগর
            <span className="block text-4xl md:text-6xl text-teal-700 mt-2">
              দরবার শরীফ
            </span>
          </h1>

          <div className="w-32 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>

          <p className="text-xl md:text-2xl text-emerald-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            আল্লাহর রহমতে এবং রাসূলের (সাঃ) আদর্শে পথপ্রদর্শিত একটি আধ্যাত্মিক প্রতিষ্ঠান
          </p>

          <p className="text-lg text-emerald-600 mb-10 max-w-2xl mx-auto">
            সুফীবাদের শিক্ষায় অনুপ্রাণিত হয়ে মানবজাতির কল্যাণে নিবেদিত
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-emerald-700 hover:to-teal-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>আমাদের সাথে যুক্ত হন</span>
            </button>
            <button className="border-2 border-emerald-600 text-emerald-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl">
              আরো জানুন
            </button>
          </div>
        </div>
      </div>

      {/* Floating Animation Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-amber-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-emerald-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-20 w-5 h-5 bg-teal-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Hero;