import React from 'react';

const PartnersSection = () => {
  const partners = [
    {
      name: "Ministry of Education",
      logo: "https://via.placeholder.com/200x100/2563eb/ffffff?text=Ministry+of+Education",
      type: "Government Partner",
      description: "Collaborating on education initiatives and policy development"
    },
    {
      name: "Kenya Red Cross",
      logo: "https://via.placeholder.com/200x100/dc2626/ffffff?text=Kenya+Red+Cross",
      type: "NGO Partner",
      description: "Joint healthcare and emergency response programs"
    },
    {
      name: "World Vision Kenya",
      logo: "https://via.placeholder.com/200x100/059669/ffffff?text=World+Vision",
      type: "International NGO",
      description: "Community development and child protection programs"
    },
    {
      name: "Kakamega County Government",
      logo: "https://via.placeholder.com/200x100/7c3aed/ffffff?text=Kakamega+County",
      type: "Local Government",
      description: "Local development initiatives and community support"
    },
    {
      name: "Equity Bank Foundation",
      logo: "https://via.placeholder.com/200x100/f59e0b/ffffff?text=Equity+Bank",
      type: "Corporate Partner",
      description: "Financial inclusion and women empowerment programs"
    },
    {
      name: "UN Women Kenya",
      logo: "https://via.placeholder.com/200x100/ec4899/ffffff?text=UN+Women",
      type: "UN Agency",
      description: "Gender equality and women's rights initiatives"
    }
  ];

  const supporters = [
    {
      name: "Individual Donors",
      count: "2,500+",
      icon: "i-fa6-solid-heart",
      color: "from-red-500 to-pink-500"
    },
    {
      name: "Corporate Sponsors",
      count: "25+",
      icon: "i-fa6-solid-building",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Volunteers",
      count: "500+",
      icon: "i-fa6-solid-hands-helping",
      color: "from-green-500 to-green-600"
    },
    {
      name: "Community Groups",
      count: "40+",
      icon: "i-fa6-solid-users",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="py-6 md:py-8 lg:py-12 bg-white dark:bg-gray-900">
      <div className="max-w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4 md:mb-6 lg:mb-8">
          <div className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-2 md:mb-3 lg:mb-4 shadow-lg">
            <i className="i-fa6-solid-handshake text-base md:text-lg lg:text-xl text-white"></i>
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 lg:mb-4">
            Our Partners & Supporters
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
            Dedicated partners and supporters sharing our vision of positive change in Kenya.
          </p>
          <div className="w-10 h-0.5 md:w-12 md:h-1 lg:w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-2 md:mt-3 lg:mt-4 rounded-full"></div>
        </div>

        {/* Supporters Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 lg:gap-4 mb-4 md:mb-6 lg:mb-8">
          {supporters.map((supporter, index) => (
            <div
              key={index}
              className="text-center p-2 md:p-3 lg:p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-lg md:rounded-xl border border-gray-200 dark:border-gray-600"
            >
              <div className={`w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-r ${supporter.color} rounded-full flex items-center justify-center mx-auto mb-1 md:mb-2 lg:mb-3`}>
                <i className={`${supporter.icon} text-white text-sm md:text-base lg:text-lg`}></i>
              </div>
              <div className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-0.5 md:mb-1">
                {supporter.count}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium text-xs md:text-sm">
                {supporter.name}
              </div>
            </div>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="mb-6 md:mb-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white text-center mb-4 md:mb-6">
            Strategic Partners
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-lg md:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 p-3 md:p-4"
              >
                {/* Logo */}
                <div className="text-center mb-2 md:mb-3">
                  <div className="w-16 h-10 md:w-20 md:h-12 mx-auto bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-1 md:mb-2 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <h4 className="text-xs md:text-sm font-bold text-gray-900 dark:text-white mb-0.5 md:mb-1">
                    {partner.name}
                  </h4>
                  <span className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-full text-xs font-semibold">
                    {partner.type}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 text-center text-xs leading-relaxed">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Become a Partner */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-xl p-6 border border-primary/20">
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Become Our Partner
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-2xl mx-auto text-sm">
              Join our network of partners and supporters to create greater impact across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center gap-1">
                  <i className="i-fa6-solid-handshake text-xs"></i>
                  Partner With Us
                </span>
              </a>
              <a
                href="/donate"
                className="border border-primary text-primary hover:bg-primary hover:text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center gap-1">
                  <i className="i-fa6-solid-heart text-xs"></i>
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

