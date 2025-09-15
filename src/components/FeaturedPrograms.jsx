import React from 'react';
import { Link } from 'react-router-dom';

// Import local NGO images
import classroomChildren from '../assets/images/classroom children.webp';
import womenEmpowerment from '../assets/images/women empowerment.jpeg';
import healthcare1 from '../assets/images/helthcare1.jpg';
import uniformChildren from '../assets/images/uniform children.jpg';

const FeaturedPrograms = () => {

  const programs = [
    {
      id: 1,
      title: "Education Sponsorship Program",
      description: "Supporting vulnerable children to access quality education from primary to technical levels through comprehensive sponsorship and educational materials.",
      image: classroomChildren,
      icon: "i-fa6-solid-graduation-cap",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      darkBgColor: "from-blue-900/20 to-blue-800/20",
      stats: "2,500+ Children",
      link: "/projects"
    },
    {
      id: 2,
      title: "Women Economic Empowerment",
      description: "Empowering women through business development training, microfinance access, and enterprise grants to help them become self-sufficient.",
      image: womenEmpowerment,
      icon: "i-fa6-solid-hand-holding-dollar",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      darkBgColor: "from-green-900/20 to-green-800/20",
      stats: "1,200+ Women",
      link: "/projects"
    },
    {
      id: 3,
      title: "Healthcare Access Initiative",
      description: "Providing integrated healthcare services through mobile clinics and health facility development to treat vulnerable populations.",
      image: healthcare1,
      icon: "i-fa6-solid-heart-pulse",
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50 to-red-100",
      darkBgColor: "from-red-900/20 to-red-800/20",
      stats: "5,000+ Patients",
      link: "/projects"
    },
    {
      id: 4,
      title: "Safe Housing Program",
      description: "Building temporary homes and providing shelter for victims of gender-based violence, offering safe spaces for healing and recovery.",
      image: uniformChildren,
      icon: "i-fa6-solid-home",
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      darkBgColor: "from-purple-900/20 to-purple-800/20",
      stats: "300+ Families",
      link: "/projects"
    }
  ];

  return (
    <section className="py-12 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 shadow-lg">
            <i className="i-fa6-solid-briefcase text-xl text-white"></i>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Featured Programs
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Key initiatives transforming lives and creating sustainable change across Kenya.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {programs.map((program, index) => (
            <div
              key={program.id}
              className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Icon */}
                <div className={`absolute top-3 right-3 w-8 h-8 bg-gradient-to-r ${program.color} rounded-lg flex items-center justify-center shadow-lg`}>
                  <i className={`${program.icon} text-white text-sm`}></i>
                </div>

                {/* Stats */}
                <div className="absolute bottom-3 left-3">
                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-xs font-semibold text-gray-900">{program.stats}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-2">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors duration-300">
                  {program.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                  {program.description}
                </p>

                {/* Action Button */}
                <Link
                  to={program.link}
                  className={`inline-flex items-center gap-1 bg-gradient-to-r ${program.color} hover:opacity-90 text-white px-2 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
                >
                  <span>Learn More</span>
                  <i className="i-fa6-solid-arrow-right text-xs"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-xl p-6 border border-primary/20">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Ready to Make a Difference?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-xl mx-auto text-sm">
              Join us in creating lasting change through donations, volunteering, or spreading awareness.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/donate"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center gap-1">
                  <i className="i-fa6-solid-heart text-xs"></i>
                  Donate Now
                </span>
              </Link>
              <Link
                to="/get-involved"
                className="border border-primary text-primary hover:bg-primary hover:text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center gap-1">
                  <i className="i-fa6-solid-hands-helping text-xs"></i>
                  Get Involved
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrograms;

