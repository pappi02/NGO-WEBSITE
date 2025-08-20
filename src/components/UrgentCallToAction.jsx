import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const UrgentCallToAction = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set campaign end date (30 days from now)
    const campaignEnd = new Date();
    campaignEnd.setDate(campaignEnd.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = campaignEnd.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const urgentCauses = [
    {
      title: "Emergency Education Fund",
      description: "Help us provide school supplies and uniforms for 500 vulnerable children this academic year.",
      target: "KSh 2,500,000",
      raised: "KSh 1,800,000",
      progress: 72,
      color: "from-blue-500 to-blue-600",
      icon: "i-fa6-solid-graduation-cap"
    },
    {
      title: "Healthcare Mobile Clinic",
      description: "Fund a mobile clinic to reach remote communities with essential medical care.",
      target: "KSh 1,800,000",
      raised: "KSh 1,200,000",
      progress: 67,
      color: "from-green-500 to-green-600",
      icon: "i-fa6-solid-ambulance"
    },
    {
      title: "Women Empowerment Fund",
      description: "Support 200 women with microfinance loans to start their own businesses.",
      target: "KSh 3,000,000",
      raised: "KSh 2,100,000",
      progress: 70,
      color: "from-purple-500 to-purple-600",
      icon: "i-fa6-solid-hand-holding-dollar"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(239,68,68,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.3),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mb-6 shadow-lg animate-pulse">
            <i className="i-fa6-solid-exclamation-triangle text-2xl text-white"></i>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Urgent Action Needed
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Join our emergency campaigns to provide immediate support to vulnerable children and women 
            who need our help right now.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Campaign Timer */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12 border border-red-200 dark:border-red-800">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Campaign Ends In
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Help us reach our goals before the campaign deadline
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-3xl md:text-4xl font-bold py-4 px-2 rounded-xl shadow-lg">
                  {value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mt-2 capitalize">
                  {unit}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgent Causes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {urgentCauses.map((cause, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${cause.color} p-6 text-white`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <i className={`${cause.icon} text-white text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{cause.title}</h3>
                    <div className="text-white/80 text-sm">Urgent Campaign</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {cause.description}
                </p>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Progress</span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{cause.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className={`bg-gradient-to-r ${cause.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${cause.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Raised: {cause.raised}</span>
                    <span className="text-gray-600 dark:text-gray-400">Target: {cause.target}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link
                  to="/donate"
                  className={`w-full bg-gradient-to-r ${cause.color} hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center block`}
                >
                  <span className="flex items-center justify-center gap-2">
                    <i className="i-fa6-solid-heart"></i>
                    Donate Now
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-white text-center shadow-xl">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              Need Immediate Help?
            </h3>
            <p className="text-xl mb-6 text-white/90">
              If you or someone you know needs urgent assistance, don't wait. 
              Contact our emergency helpline 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+254722304102"
                className="bg-white text-red-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center gap-2">
                  <i className="i-fa6-solid-phone"></i>
                  Call Emergency Line
                </span>
              </a>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-red-500 transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center gap-2">
                  <i className="i-fa6-solid-envelope"></i>
                  Contact Us
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UrgentCallToAction;



