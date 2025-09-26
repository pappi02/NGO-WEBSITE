import React from 'react';
import Hero from '../components/Hero';
import FeaturedPrograms from '../components/FeaturedPrograms';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      <FeaturedPrograms />
      <Testimonials />
      
      <Footer />
    </div>
  );
};

export default HomePage;
