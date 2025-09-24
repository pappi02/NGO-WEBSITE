import React, { useEffect, useState } from 'react';

const ImpactCounter = () => {
  const [counters, setCounters] = useState({
    beneficiaries: 0,
    projects: 0,
    countries: 0,
    volunteers: 0
  });

  const targetValues = {
    beneficiaries: 50000,
    projects: 150,
    countries: 15,
    volunteers: 2500
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        beneficiaries: Math.floor(targetValues.beneficiaries * progress),
        projects: Math.floor(targetValues.projects * progress),
        countries: Math.floor(targetValues.countries * progress),
        volunteers: Math.floor(targetValues.volunteers * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targetValues);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const counterItems = [
    {
      label: 'Lives Impacted',
      value: counters.beneficiaries,
      suffix: '+',
      icon: '👥'
    },
    {
      label: 'Active Projects',
      value: counters.projects,
      suffix: '',
      icon: '🏗️'
    },
    {
      label: 'Countries',
      value: counters.countries,
      suffix: '',
      icon: '🌍'
    },
    {
      label: 'Volunteers',
      value: counters.volunteers,
      suffix: '+',
      icon: '❤️'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {counterItems.map((item, index) => (
        <div key={index} className="text-center">
          <div className="text-4xl mb-2">{item.icon}</div>
          <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
            {item.value.toLocaleString()}{item.suffix}
          </div>
          <div className="text-gray-600 font-medium">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default ImpactCounter;
