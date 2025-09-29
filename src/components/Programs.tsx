import React from 'react';
import { Clock, Users2, BookOpen, Heart, Star, Sparkles } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'দৈনিক জিকির ও নামাজ',
      description: 'নিয়মিত জামায়াতের সাথে পাঁচ ওয়াক্ত নামাজ এবং সকাল-সন্ধ্যার জিকির',
      time: 'দৈনিক',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'কুরআন ও হাদিস শিক্ষা',
      description: 'সাপ্তাহিক কুরআন তেলাওয়াত ও হাদিস অধ্যয়নের মাহফিল',
      time: 'প্রতি শুক্রবার',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      icon: <Users2 className="w-6 h-6" />,
      title: 'সুফী সংগীত ও কাওয়ালি',
      description: 'আধ্যাত্মিক সংগীত ও কাওয়ালির মাধ্যমে আল্লাহর স্মরণ',
      time: 'মাসিক',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'দাতব্য কার্যক্রম',
      description: 'গরিব ও অসহায়দের মধ্যে খাদ্য, বস্ত্র ও অর্থ সহায়তা বিতরণ',
      time: 'নিয়মিত',
      color: 'from-rose-500 to-pink-600'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'মিলাদুন্নবী (সাঃ)',
      description: 'প্রিয় নবী হযরত মুহাম্মদ (সাঃ) এর জন্ম উৎসব ও সীরাত আলোচনা',
      time: 'বার্ষিক',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'আধ্যাত্মিক পরামর্শ',
      description: 'ব্যক্তিগত আধ্যাত্মিক সমস্যা ও জীবনের পথনির্দেশনা',
      time: 'প্রয়োজন অনুসারে',
      color: 'from-violet-500 to-purple-600'
    }
  ];

  return (
    <section id="programs" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
            আমাদের কার্যক্রমসমূহ
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            আধ্যাত্মিক উন্নয়ন এবং সমাজসেবার জন্য আমাদের নিয়মিত কার্যক্রম
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100 group"
            >
              <div className={`w-14 h-14 bg-gradient-to-r ${program.color} rounded-xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                {program.icon}
              </div>
              
              <h3 className="text-xl font-bold text-emerald-800 mb-3">
                {program.title}
              </h3>
              
              <p className="text-emerald-600 mb-4 leading-relaxed">
                {program.description}
              </p>
              
              <div className={`inline-block bg-gradient-to-r ${program.color} text-white px-4 py-2 rounded-full text-sm font-semibold`}>
                {program.time}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-10 shadow-lg max-w-4xl mx-auto border border-emerald-100">
            <h3 className="text-2xl font-bold text-emerald-800 mb-6">
              কার্যক্রমে অংশগ্রহণ করুন
            </h3>
            <p className="text-emerald-600 mb-8 leading-relaxed">
              সকল ধর্মপ্রাণ মুসলমান ভাই-বোনদের আমাদের কার্যক্রমে অংশগ্রহণের জন্য 
              আন্তরিক দাওয়াত। আধ্যাত্মিক উন্নতি ও সমাজসেবায় একসাথে কাজ করুন।
            </p>
            <button className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-emerald-700 hover:to-teal-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              যোগাযোগ করুন
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;