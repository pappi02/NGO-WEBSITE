import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Heart,
  MapPin,
  Award,
  TrendingUp,
  Users,
  Target,
  Zap
} from 'lucide-react';

const ImpactStats = () => {
  const [counters, setCounters] = useState({
    children: 0,
    families: 0,
    villages: 0,
    projects: 0
  });

  const targets = {
    children: 48,
    families: 5,
    villages: 34,
    projects: 15
  };

  useEffect(() => {
    const animateCounters = () => {
      const duration = 1500; // 2.5 seconds
      const steps = 75;
      const increment = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;

        setCounters({
          children: Math.floor(targets.children * progress),
          families: Math.floor(targets.families * progress),
          villages: Math.floor(targets.villages * progress),
          projects: Math.floor(targets.projects * progress)
        });

        if (step >= steps) {
          clearInterval(timer);
          setCounters(targets);
        }
      }, increment);

      return () => clearInterval(timer);
    };

    // Start animation when component mounts
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('impact-stats');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      number: counters.children,
      suffix: '+',
      label: 'Children Educated',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      darkBgColor: 'from-blue-900/20 to-blue-800/20',
      description: 'Access to quality education and learning'
    },
    {
      number: counters.families,
      suffix: '+',
      label: 'Families Supported',
      icon: Heart,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      darkBgColor: 'from-green-900/20 to-green-800/20',
      description: 'Comprehensive family support programs'
    },
    {
      number: counters.villages,
      suffix: '+',
      label: 'Villages Reached',
      icon: MapPin,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      darkBgColor: 'from-purple-900/20 to-purple-800/20',
      description: 'Communities transformed and empowered'
    },
    {
      number: counters.projects,
      suffix: '+',
      label: 'Projects Completed',
      icon: Award,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      darkBgColor: 'from-orange-900/20 to-orange-800/20',
      description: 'Successful initiatives and programs'
    }
  ];

  return (
    <section
      id="impact-stats"
      className="relative py-12 lg:py-16 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(244,196,48,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(42,157,143,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_80%,rgba(138,43,226,0.2),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-6 shadow-xl transform hover:scale-105 transition-all duration-300">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Transforming lives across Kenya through education, healthcare, and empowerment programs.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} dark:${stat.darkBgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl mb-4 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                <stat.icon className="w-8 h-8 text-white dark:text-orange-500" />
              </div>

              {/* Number */}
              <div className="relative z-10">
                <div className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}>
                  {stat.number.toLocaleString()}{stat.suffix}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {stat.label}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                  {stat.description}
                </p>
                <div className={`w-12 h-1 bg-gradient-to-r ${stat.color} rounded-full group-hover:w-16 transition-all duration-300`}></div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-tr from-white/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default ImpactStats