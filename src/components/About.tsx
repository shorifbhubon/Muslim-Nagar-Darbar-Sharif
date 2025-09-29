import React from 'react';
import { BookOpen, Users, Lightbulb, Compass } from 'lucide-react';

const About = () => {
  const principles = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'ইসলামিক শিক্ষা',
      description: 'কুরআন ও হাদিসের আলোকে আধ্যাত্মিক শিক্ষা প্রদান'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'সামাজিক সেবা',
      description: 'অসহায় ও দরিদ্র মানুষের পাশে থাকা'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'আধ্যাত্মিক উন্নতি',
      description: 'আত্মশুদ্ধি ও আল্লাহর নৈকট্য লাভের পথ নির্দেশনা'
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'সুফী ঐতিহ্য',
      description: 'সুফী-সাধকদের পবিত্র ঐতিহ্য অনুসরণ'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
            আমাদের পরিচয়
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            মুসলিম নগর দরবার শরীফ একটি আধ্যাত্মিক প্রতিষ্ঠান যা ইসলামের সুফী ঐতিহ্যের 
            আলোকে মানুষের আত্মিক উন্নয়নে কাজ করে যাচ্ছে। আমাদের লক্ষ্য হলো আল্লাহর 
            রহমত ও রাসূলের (সাঃ) আদর্শের মাধ্যমে সকল মানুষকে সঠিক পথ দেখানো।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                {principle.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-800 mb-4">
                {principle.title}
              </h3>
              <p className="text-emerald-600 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-6">আমাদের লক্ষ্য</h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            "আল্লাহর সন্তুষ্টি অর্জন এবং আত্মশুদ্ধি। 
            সুফীবাদের শিক্ষার মাধ্যমে আত্মার পরিশুদ্ধতা এবং সমাজে শান্তি প্রতিষ্ঠা করা।"
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;