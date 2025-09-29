import React from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

const Events = () => {
  const upcomingEvents = [
    {
      title: 'মিলাদুন্নবী (সাঃ) উৎসব',
      date: '২৭ সেপ্টেম্বর, ২০২৪',
      time: 'রাত ৮:০০',
      location: 'দরবার শরীফ প্রাঙ্গণ',
      description: 'প্রিয় নবী হযরত মুহাম্মদ (সাঃ) এর পবিত্র জন্মদিন উপলক্ষে বিশেষ মাহফিল ও নাত-কাওয়ালি',
      attendees: '৫০০+ অংশগ্রহণকারী প্রত্যাশিত',
      color: 'from-emerald-500 to-green-600'
    },
    {
      title: 'সাপ্তাহিক হাদিস অধ্যয়ন',
      date: 'প্রতি শুক্রবার',
      time: 'মাগরিবের পর',
      location: 'মূল হল',
      description: 'সহিহ বুখারী ও মুসলিম শরীফ থেকে হাদিস পাঠ ও ব্যাখ্যা',
      attendees: 'সকলের জন্য উন্মুক্ত',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      title: 'দাতব্য খাদ্য বিতরণ',
      date: '১৫ অক্টোবর, ২০২৪',
      time: 'সকাল ১০:০০',
      location: 'পার্শ্ববর্তী এলাকা',
      description: 'অসহায় ও দরিদ্র পরিবারগুলোর মধ্যে বিনামূল্যে খাদ্য সামগ্রী বিতরণ',
      attendees: 'স্বেচ্ছাসেবক প্রয়োজন',
      color: 'from-rose-500 to-pink-600'
    }
  ];

  const pastEvents = [
    {
      title: 'রমজান ইফতার মাহফিল',
      date: '২০ এপ্রিল, ২০২৪',
      description: 'সকল ধর্মপ্রাণ মুসলমানদের নিয়ে ইফতার ও দোয়া মাহফিল'
    },
    {
      title: 'শবে বরাত বিশেষ নামাজ',
      date: '২৫ ফেব্রুয়ারি, ২০২৪',
      description: 'শবে বরাতের রাতে বিশেষ নফল নামাজ ও দোয়া'
    },
    {
      title: 'কুরআন তেলাওয়াত প্রতিযোগিতা',
      date: '১০ জানুয়ারি, ২০২৪',
      description: 'স্থানীয় তরুণদের মধ্যে কুরআন তেলাওয়াত প্রতিযোগিতা'
    }
  ];

  return (
    <section id="events" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
            অনুষ্ঠান ও ইভেন্ট
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            আমাদের নিয়মিত ধর্মীয় অনুষ্ঠান ও সামাজিক কার্যক্রমে অংশগ্রহণ করুন
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-emerald-800 mb-8 text-center">আসছে শীঘ্রই</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100"
              >
                <div className={`w-full h-2 bg-gradient-to-r ${event.color} rounded-full mb-6`}></div>
                
                <h4 className="text-xl font-bold text-emerald-800 mb-4">
                  {event.title}
                </h4>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-emerald-600">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-emerald-600">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-emerald-600">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-emerald-600">
                    <Users className="w-4 h-4" />
                    <span>{event.attendees}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {event.description}
                </p>
                
                <button className={`w-full bg-gradient-to-r ${event.color} text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300`}>
                  অংশগ্রহণের জন্য নিবন্ধন
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h3 className="text-3xl font-bold text-emerald-800 mb-8 text-center">অতীতের অনুষ্ঠান</h3>
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-emerald-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pastEvents.map((event, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-800 mb-2">
                    {event.title}
                  </h4>
                  <p className="text-emerald-600 text-sm mb-3">
                    {event.date}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-10 text-white">
            <h3 className="text-3xl font-bold mb-6">নিয়মিত আপডেট পেতে চান?</h3>
            <p className="text-xl mb-8 opacity-90">
              আমাদের সকল অনুষ্ঠানের খবর পেতে আমাদের সাথে যুক্ত থাকুন
            </p>
            <button className="bg-white text-emerald-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg">
              আমাদের ফলো করুন
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;