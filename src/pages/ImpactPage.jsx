import React from 'react';
import ImpactGallery from '../components/ImpactGallery';
import ImpactStats from '../components/ImpactStats';

const ImpactPage = () => {
  return (
    <div className="min-h-screen">
        <ImpactStats />
      <ImpactGallery />
    </div>
  );
};

export default ImpactPage;
