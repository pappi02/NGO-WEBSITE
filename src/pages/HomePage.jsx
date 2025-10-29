import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import About from '../components/About';
import FeaturedPrograms from '../components/FeaturedPrograms';
import ImpactGallery from '../components/ImpactGallery';
import LatestNews from '../components/LatestNews';
import Testimonials from '../components/Testimonials';
import GetInvolved from '../components/GetInvolved';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';

// Lazy load heavy components
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));
const UrgentCallToAction = lazy(() => import('../components/UrgentCallToAction'));

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Mary Nyangweso Foundation - Empowering Communities in Kenya</title>
        <meta name="description" content="Join us in creating lasting change through education, healthcare, and poverty relief initiatives in Kenya." />
        <meta name="keywords" content="NGO, charity, education, healthcare, women empowerment, child welfare, poverty relief, Kenya" />
        <link rel="canonical" href="https://marynyangwesofoundation.org/" />
      </Helmet>
      <Navbar />
      <Hero />
      <About />
      <FeaturedPrograms />
      <ImpactGallery />
      <LatestNews />

      <Suspense fallback={<LoadingSpinner />}>
        <TrustIndicators />
      </Suspense>

      <Testimonials />
      <GetInvolved />

      <Suspense fallback={<LoadingSpinner />}>
        <UrgentCallToAction />
      </Suspense>

      <Footer />
    </>
  );
};

export default HomePage;
