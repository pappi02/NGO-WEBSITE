import React from 'react';
import Hero from '../components/Hero';
import FeaturedPrograms from '../components/FeaturedPrograms';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      
      <FeaturedPrograms />
      <Testimonials />
      
      <Footer />
    </div>
  );
};

export default HomePage;
