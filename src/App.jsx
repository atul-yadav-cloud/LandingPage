import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-white antialiased selection:bg-red selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Work />
      <Footer />
      
      {/* Aane wale sections yahan add honge */}
    </div>
  );
}
