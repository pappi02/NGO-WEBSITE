import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, Heart, Target, TrendingUp } from 'lucide-react';

// Import empowerment images
import women1 from '../assets/images/women1.jpg';
import women2 from '../assets/images/women2.jpg';
import womenchild1 from '../assets/images/womenchild1.jpg';
import womenchild2 from '../assets/images/womenchild2.jpg';
import womenchild3 from '../assets/images/womenchild3.jpg';
import womenchil4 from '../assets/images/womenchil4.jpg';

const EmpowermentImpactPage = () => {
  const empowermentImages = [
    { src: women1, alt: 'Women empowerment program', title: 'Women Skills Training' },
    { src: women2, alt: 'Women empowerment program', title: 'Entrepreneurship Workshop' },
    { src: womenchild1, alt: 'Women and children support program', title: 'Family Support Initiative' },
    { src: womenchild2, alt: 'Women and children support program', title: 'Maternal Health Program' },
    { src: womenchild3, alt: 'Women and children support program', title: 'Child Development Support' },
    { src: womenchil4, alt: 'Women and children support program', title: 'Community Health Outreach' }
  ];

  return (
    <>
      <Helmet>
        <title>Empowerment Programs - Our Impact | NGO Website</title>
        <meta name="description" content="Explore our women and children empowerment programs that provide education, skills training, and support to build stronger families and communities." />
        <meta property="og:title" content="Empowerment Programs - Our Impact" />
        <meta property="og:description" content="Explore our women and children empowerment programs that provide education, skills training, and support to build stronger families and communities." />
        <meta property="og:image" content={women1} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-r from-purple-600 to-pink-600 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Empowerment Programs
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Empowering women and children through education, skills training, and comprehensive support programs
            </p>
          </div>
        </section>

        {/* Impact Overview */}
        <section className="py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Empowerment Impact
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                We believe that empowered women and children create empowered communities. Our programs provide the tools, knowledge, and support needed to break cycles of poverty and build brighter futures.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-purple-500 mb-2">60+</div>
                <div className="text-gray-600 dark:text-gray-400">Women Empowered</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-pink-500 mb-2">180+</div>
                <div className="text-gray-600 dark:text-gray-400">Children Supported</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-500 mb-2">75%</div>
                <div className="text-gray-600 dark:text-gray-400">Income Increase</div>
              </div>
            </div>

            {/* Programs */}
            <div className="space-y-16">
              {/* Women Empowerment */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <div className="grid grid-cols-2 gap-2 p-8">
                      {empowermentImages.slice(0, 4).map((image, index) => (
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
                      Women Empowerment
                    </h3>
                    <div className="space-y-4 text-gray-600 dark:text-gray-300">
                      <p>
                        Our women empowerment programs provide comprehensive training in business skills, financial literacy, and leadership development to help women become economically independent and community leaders.
                      </p>
                      <p>
                        Through vocational training, entrepreneurship workshops, and mentorship programs, we equip women with the knowledge and confidence to start businesses, manage finances, and advocate for their rights.
                      </p>
                      <p>
                        We also provide childcare support during training sessions, ensuring that mothers can participate without worrying about their children's well-being.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Women & Children Support */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
                <div className="md:flex flex-row-reverse">
                  <div className="md:w-1/2">
                    <div className="grid grid-cols-2 gap-2 p-8">
                      {empowermentImages.slice(4).map((image, index) => (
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
                      Women & Children Support
                    </h3>
                    <div className="space-y-4 text-gray-600 dark:text-gray-300">
                      <p>
                        Our integrated programs support both women and their children, recognizing that family well-being is interconnected. We provide holistic support that addresses the needs of the entire family unit.
                      </p>
                      <p>
                        This includes maternal health services, early childhood development programs, family planning education, and nutritional support for pregnant women and young children.
                      </p>
                      <p>
                        By supporting families comprehensively, we break intergenerational cycles of poverty and create sustainable pathways to prosperity for future generations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Program Benefits */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Economic Empowerment</h4>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Skills training and vocational education</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Business development and entrepreneurship</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Financial literacy and savings programs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Access to microfinance and credit</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-red-50 dark:from-pink-900/20 dark:to-red-900/20 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Health & Well-being</h4>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Maternal and child health services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div class="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Nutrition and family planning education</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div class="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Mental health support and counseling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div class="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Domestic violence prevention and support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Success Stories */}
            <div className="mt-16 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-8 md:p-12 rounded-3xl">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
                Empowerment Success Stories
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">From Seamstress to Business Owner</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    "The skills training program taught me advanced tailoring techniques and business management. Now I employ 5 other women and support my children's education."
                  </p>
                  <cite className="text-sm text-gray-500 dark:text-gray-500">- Grace, Entrepreneur</cite>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Breaking the Cycle</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    "With the family support program, I learned to plan my family and manage my health. My children now have better nutrition and I can work without worry."
                  </p>
                  <cite className="text-sm text-gray-500 dark:text-gray-500">- Sarah, Mother of Three</cite>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white">
                <h3 className="text-3xl font-bold mb-4">Empower Lives Today</h3>
                <p className="text-xl mb-8 opacity-90">
                  Support our empowerment programs and help women and children build stronger, more prosperous futures.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/donate"
                    className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    Donate Now
                  </a>
                  <a
                    href="/get-involved"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-300"
                  >
                    Become a Mentor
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

export default EmpowermentImpactPage;
