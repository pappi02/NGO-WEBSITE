import React from 'react';
import {
  Handshake,
  HeartHandshake,
  Building2,
  Users,
  Network,
  Heart,
  Globe,
  Award,
  Star,
  Shield,
  Zap
} from 'lucide-react';

const PartnersSection = () => {
  const partners = [
    {
      name: "Ministry of Education",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%232563eb'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>MOE</text></svg>",
      type: "Government"
    },
    {
      name: "Kenya Red Cross",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%23dc2626'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>KRC</text></svg>",
      type: "NGO"
    },
    {
      name: "World Vision",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%23059669'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>WV</text></svg>",
      type: "International"
    },
    {
      name: "Kakamega County",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%237c3aed'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>KC</text></svg>",
      type: "Local Gov"
    },
    {
      name: "Equity Bank",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%23f59e0b'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>EB</text></svg>",
      type: "Corporate"
    },
    {
      name: "UN Women",
      logo: "data:image/svg+xml;charset=UTF-8,<svg width='200' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='100' fill='%23ec4899'/><text x='100' y='55' font-family='Arial,sans-serif' font-size='24' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>UNW</text></svg>",
      type: "UN Agency"
    }
  ];

  const supporters = [
    {
      name: "Individual Donors",
      count: "1,200+",
      icon: HeartHandshake,
      color: "from-red-500 to-pink-500",
      description: "Generous individuals supporting our cause"
    },
    {
      name: "Corporate Sponsors",
      count: "15+",
      icon: Building2,
      color: "from-blue-500 to-blue-600",
      description: "Companies committed to social impact"
    },
    {
      name: "Active Volunteers",
      count: "180+",
      icon: Users,
      color: "from-green-500 to-green-600",
      description: "Dedicated volunteers making a difference"
    },
    {
      name: "Community Groups",
      count: "25+",
      icon: Network,
      color: "from-purple-500 to-purple-600",
      description: "Local organizations working together"
    }
  ];

  return (
    <section className="py-6 md:py-8 lg:py-12 bg-white dark:bg-gray-900">
      <div className="max-w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4 md:mb-6 lg:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-4 md:mb-6 lg:mb-8 shadow-xl transform hover:scale-105 transition-all duration-300">
            <Handshake className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white" />
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 lg:mb-4">
            Our Partners & Supporters
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
            Dedicated partners and supporters sharing our vision of positive change in Kenya.
          </p>
          <div className="w-16 h-1 md:w-20 md:h-1.5 lg:w-24 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 md:mt-6 lg:mt-8 rounded-full"></div>
        </div>

        {/* Supporters Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-6 md:mb-8 lg:mb-10">
          {supporters.map((supporter, index) => (
            <div
              key={index}
              className="group text-center p-4 md:p-5 lg:p-6 bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
            >
              <div className={`w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-gradient-to-r ${supporter.color} rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 lg:mb-5 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                <supporter.icon className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-white" />
              </div>
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
                {supporter.count}
              </div>
              <div className="text-gray-700 dark:text-gray-300 font-semibold text-sm md:text-base mb-1">
                {supporter.name}
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed">
                {supporter.description}
              </div>
            </div>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="mb-8 md:mb-10">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white text-center mb-6 md:mb-8">
            Strategic Partners
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 p-4 md:p-6"
              >
                {/* Logo */}
                <div className="text-center mb-3 md:mb-4">
                  <div className="w-20 h-14 md:w-24 md:h-16 mx-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center mb-2 md:mb-3 group-hover:scale-105 transition-all duration-300 shadow-inner">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        // Fallback to modern icon if image fails to load
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-primary to-secondary rounded-lg items-center justify-center">
                      {partner.type === 'Government' && <Globe className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                      {partner.type === 'NGO' && <Heart className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                      {partner.type === 'International' && <Award className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                      {partner.type === 'Local Gov' && <Shield className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                      {partner.type === 'Corporate' && <Building2 className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                      {partner.type === 'UN Agency' && <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />}
                    </div>
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
                    {partner.name}
                  </h4>
                  <span className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-2 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-semibold shadow-sm">
                    {partner.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Become a Partner */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 md:p-10 border border-primary/20 shadow-xl">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-6 shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Become Our Partner
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Join our network of partners and supporters to create greater impact across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-8 py-3 rounded-xl text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center gap-2">
                  <Handshake className="w-5 h-5" />
                  Partner With Us
                </span>
              </a>
              <a
                href="/donate"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-xl text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Support Our Work
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;

