import React from 'react';
import { ShieldCheck, Award, Users, Globe } from 'lucide-react';

const TrustIndicators = () => {
  const certifications = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "501(c)(3) Certified",
      description: "Registered non-profit organization"
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "GuideStar Platinum",
      description: "Highest transparency rating"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "BBB Accredited",
      description: "Better Business Bureau A+ rating"
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "UN ECOSOC",
      description: "Special consultative status"
    }
  ];

  const partners = [
    { name: "UNICEF", logo: "/partners/unicef.png" },
    { name: "WHO", logo: "/partners/who.png" },
    { name: "World Bank", logo: "/partners/worldbank.png" },
    { name: "Red Cross", logo: "/partners/redcross.png" }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Trusted & Verified
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">{cert.icon}</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                {cert.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{cert.description}</p>
            </div>
          ))}
        </div>

       {/* <div className="text-center">
          <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white">
            Our Partners
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {partners.map((partner, index) => (
              <img
                key={index}
                src={partner.logo}
                alt={partner.name}
                className="h-12 grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
            ))}
          </div>
        </div>*/}
      </div>
    </section>
  );
};

export default TrustIndicators;
