import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Heart, Users, Target, TrendingUp } from 'lucide-react';

// Import welfare images
import feeding1 from '../assets/images/feeding1.jpg';
import feeding2 from '../assets/images/feeding2.jpg';
import feeding3 from '../assets/images/feeding3.jpg';
import lunch1 from '../assets/images/lunch1.jpg';
import lunch2 from '../assets/images/lunch2.jpg';
import lunch3 from '../assets/images/lunch3.jpg';

const WelfareImpactPage = () => {
  const welfareImages = [
    { src: feeding1, alt: 'Feeding program for children', title: 'Nutritious Meals Distribution' },
    { src: feeding2, alt: 'Feeding program for children', title: 'Community Feeding Initiative' },
    { src: feeding3, alt: 'Feeding program for children', title: 'School Feeding Program' },
    { src: lunch1, alt: 'School lunch program', title: 'Daily School Lunches' },
    { src: lunch2, alt: 'School lunch program', title: 'Balanced Nutrition Program' },
    { src: lunch3, alt: 'School lunch program', title: 'Healthy Meal Distribution' }
  ];

  return (
    <>
      <Helmet>
        <title>Welfare Programs - Our Impact | NGO Website</title>
        <meta name="description" content="Discover how our welfare programs provide essential nutrition and support to vulnerable children and families across Kenya." />
        <meta property="og:title" content="Welfare Programs - Our Impact" />
        <meta property="og:description" content="Discover how our welfare programs provide essential nutrition and support to vulnerable children and families across Kenya." />
        <meta property="og:image" content={feeding1} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-r from-primary to-secondary overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Welfare Programs
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Providing essential nutrition and support to vulnerable children and families across Kenya
            </p>
          </div>
        </section>

        {/* Impact Overview */}
        <section className="py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Welfare Impact
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Through our comprehensive welfare programs, we ensure that no child goes hungry and every family receives the support they need to thrive.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">150+</div>
                <div className="text-gray-600 dark:text-gray-400">Children Fed Daily</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-500 mb-2">1</div>
                <div className="text-gray-600 dark:text-gray-400">Schools Supported</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-purple-500 mb-2">95%</div>
                <div className="text-gray-600 dark:text-gray-400">Attendance Improvement</div>
              </div>
            </div>

            {/* Programs */}
            <div className="space-y-16">
              {/* Feeding Program */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <div className="grid grid-cols-2 gap-2 p-8">
                      {welfareImages.slice(0, 4).map((image, index) => (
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
                      Feeding Programs
                    </h3>
                    <div className="space-y-4 text-gray-600 dark:text-gray-300">
                      <p>
                        Our feeding programs provide nutritious meals to children in vulnerable communities, ensuring they receive the essential nutrients needed for healthy growth and development.
                      </p>
                      <p>
                        Through partnerships with local schools and communities, we deliver daily meals that include proteins, vegetables, and grains, combating malnutrition and improving overall health outcomes.
                      </p>
                      <p>
                        Each meal is carefully planned by nutritionists to meet the dietary needs of growing children, with special attention to those with specific nutritional requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* School Lunch Program */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
                <div className="md:flex flex-row-reverse">
                  <div className="md:w-1/2">
                    <div className="grid grid-cols-2 gap-2 p-8">
                      {welfareImages.slice(4).map((image, index) => (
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
                      School Lunch Program
                    </h3>
                    <div className="space-y-4 text-gray-600 dark:text-gray-300">
                      <p>
                        Our school lunch program ensures that children can focus on their education without the distraction of hunger, providing balanced meals during school hours.
                      </p>
                      <p>
                        Working with school administrations, we deliver fresh, locally-sourced ingredients to prepare nutritious meals that support cognitive development and academic performance.
                      </p>
                      <p>
                        The program has shown remarkable results, with improved attendance rates and better concentration levels among participating students.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-white">
                <h3 className="text-3xl font-bold mb-4">Join Our Welfare Mission</h3>
                <p className="text-xl mb-8 opacity-90">
                  Your support can help us feed more children and create lasting change in communities across Kenya.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/donate"
                    className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    Donate Now
                  </a>
                  <a
                    href="/get-involved"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary transition-colors duration-300"
                  >
                    Get Involved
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

export default WelfareImpactPage;
