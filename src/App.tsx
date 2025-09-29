import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import PrayerTimes from './components/PrayerTimes';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <Header />
      <Hero />
      <About />
      <Programs />
      <PrayerTimes />
      <Events />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;