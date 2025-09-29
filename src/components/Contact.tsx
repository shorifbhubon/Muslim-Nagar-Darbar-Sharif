import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, Heart } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'ঠিকানা',
      details: 'মুসলিম নগর দরবার শরীফ',
      subDetails: 'সাধুরপাড়া, বকশিগঞ্জ, জামালপুর, বাংলাদেশ'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'ফোন নম্বর',
      details: '+৮৮০১৯৫৬৪৩১৯০৭',
      subDetails: '+৮৮০১৯৫৬৪৩১৯০৭'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'ইমেইল',
      details: 'info@muslimnogor.org',
      subDetails: 'darbarsharing@gmail.com'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'খোলার সময়',
      details: 'সকাল ৫:০০ - রাত ১০:০০',
      subDetails: 'সাত দিন খোলা'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
            যোগাযোগ করুন
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            আমাদের সাথে যোগাযোগ করুন। আমরা আপনার সেবায় নিয়োজিত।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-8">
              যোগাযোগের তথ্য
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl hover:shadow-lg transition-all duration-300 border border-emerald-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-emerald-800 mb-1">
                      {info.title}
                    </h4>
                    <p className="text-emerald-700 font-medium">
                      {info.details}
                    </p>
                    {info.subDetails && (
                      <p className="text-emerald-600 text-sm">
                        {info.subDetails}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Donation Section */}
            <div className="mt-8 p-8 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Heart className="w-6 h-6" />
                <h4 className="text-xl font-bold">দান ও অনুদান</h4>
              </div>
              <p className="mb-4 opacity-90">
                আমাদের সামাজিক কল্যাণমূলক কাজে অংশগ্রহণ করুন
              </p>
              <p className="font-mono text-lg bg-white/20 p-3 rounded-lg">
                বিকাশ/নগদ: +৮৮০ ১৭১২-৩৪৫৬৭ৈ
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-8">
              আমাদের বার্তা পাঠান
            </h3>
            
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-emerald-700 font-medium mb-2">
                  আপনার নাম *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="নাম লিখুন"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-emerald-700 font-medium mb-2">
                  ইমেইল ঠিকানা *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="ইমেইল ঠিকানা"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-emerald-700 font-medium mb-2">
                  ফোন নম্বর
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="ফোন নম্বর"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-emerald-700 font-medium mb-2">
                  বিষয় *
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="বার্তার বিষয়"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-emerald-700 font-medium mb-2">
                  বার্তা *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="আপনার বার্তা লিখুন"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>বার্তা পাঠান</span>
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-emerald-800 mb-8 text-center">
            আমাদের অবস্থান
          </h3>
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-12 text-center border border-emerald-200">
            <MapPin className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
            <p className="text-emerald-700 text-lg">
              মুসলিম নগর দরবার শরীফ<br />
              সাধুরপাড়া, বকশিগঞ্জ, জামালপুর,  বাংলাদেশ। 
            </p>
            <button
  onClick={() =>
    window.open("https://www.google.com/maps/place/Muslim+Nagar+Darbar+Sharif/@25.2206304,89.8237464,19z/data=!3m1!4b1!4m6!3m5!1s0x39fd68ef0568081f:0x556146e8249d2849!8m2!3d25.2206304!4d89.8243901!16s%2Fg%2F11cs9yh2vl!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D", "_blank")
  }
  className="mt-6 bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition-colors duration-200"
>
  গুগল ম্যাপে দেখুন
</button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;