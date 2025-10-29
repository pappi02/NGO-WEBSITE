import React from 'react';
import { Helmet } from 'react-helmet-async';
import { GraduationCap, BookOpen, Users, Award } from 'lucide-react';

// Import education images
import uniformed1 from '../assets/images/uniformed1.jpg';
import uniformed2 from '../assets/images/uniformed2.jpg';
import uniformed3 from '../assets/images/uniformed3.jpg';
import uniformed4 from '../assets/images/uniformed4.jpg';

const EducationImpactPage = () => {
  const educationImages = [
    { src: uniformed1, alt: 'Children in school uniforms', title: 'School Uniform Distribution' },
    { src: uniformed2, alt: 'Children in school uniforms', title: 'Uniform Support Program' },
    { src: uniformed3, alt: 'Children in school uniforms', title: 'Education Access Initiative' },
    { src: uniformed4, alt: 'Children in school uniforms', title: 'School Readiness Program' }
  ];

  return (
    <>
      <Helmet>
        <title>Education Programs - Our Impact | NGO Website</title>
        <meta name="description" content="Learn about our education initiatives that provide school uniforms and support to ensure children can attend school and receive quality education." />
        <meta property="og:title" content="Education Programs - Our Impact" />
        <meta property="og:description" content="Learn about our education initiatives that provide school uniforms and support to ensure children can attend school and receive quality education." />
        <meta property="og:image" content={uniformed1} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-r from-blue-600 to-purple-600 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Education Programs
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Breaking barriers to education by providing uniforms and support to ensure every child can attend school
            </p>
          </div>
        </section>

        {/* Impact Overview */}
        <section className="py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Education Impact
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                We believe that education is the foundation of a better future. Our programs remove financial barriers and provide the necessary support for children to succeed academically.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-blue-500 mb-2">250+</div>
                <div className="text-gray-600 dark:text-gray-400">Children Supported</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-purple-500 mb-2">2</div>
                <div className="text-gray-600 dark:text-gray-400">Schools Partnered</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-500 mb-2">88%</div>
                <div className="text-gray-600 dark:text-gray-400">Attendance Rate</div>
              </div>
            </div>

            {/* School Uniform Support Program */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="grid grid-cols-2 gap-2 p-8">
                    {educationImages.map((image, index) => (
                      <div key={index} className="aspect-square rounded-xl overflow-hidden">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    School Uniform Support
                  </h3>
                  <div className="space-y-4 text-gray-600 dark:text-gray-300">
                    <p>
                      Many children in Kenya cannot attend school due to the lack of proper school uniforms, which are often mandatory requirements. Our uniform support program addresses this critical barrier to education.
                    </p>
                    <p>
                      We provide high-quality, durable uniforms that meet school standards, ensuring children can participate fully in their education without fear of discrimination or exclusion.
                    </p>
                    <p>
                      Through partnerships with local tailors and suppliers, we source affordable uniforms while supporting local economies. Each uniform comes with care instructions to ensure longevity.
                    </p>
                    <p>
                      The program has dramatically improved school attendance rates, with children now able to focus on learning rather than worrying about their appearance or acceptance in school.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Program Benefits */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Academic Benefits</h4>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Increased school attendance and punctuality</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Improved focus and concentration in class</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Better academic performance and grades</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Reduced dropout rates</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Social Benefits</h4>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Enhanced self-esteem and confidence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Greater sense of belonging and inclusion</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Positive peer relationships and social skills</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Long-term career and life opportunities</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
                <h3 className="text-3xl font-bold mb-4">Invest in Education</h3>
                <p className="text-xl mb-8 opacity-90">
                  Help us provide uniforms and educational support to more children, creating brighter futures for Kenya's youth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/donate"
                    className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    Donate Now
                  </a>
                  <a
                    href="/get-involved"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300"
                  >
                    Volunteer
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default EducationImpactPage;
