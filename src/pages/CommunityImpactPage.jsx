import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Building2, Users, Heart, Target } from 'lucide-react';

// Import community images
import sitting1 from '../assets/images/sitting1.jpg';

const CommunityImpactPage = () => {
  const communityImages = [
    { src: sitting1, alt: 'Community gathering', title: 'Community Engagement Session' }
  ];

  return (
    <>
      <Helmet>
        <title>Community Programs - Our Impact | NGO Website</title>
        <meta name="description" content="Discover our community engagement initiatives that bring people together for support, development, and collective growth across Kenyan communities." />
        <meta property="og:title" content="Community Programs - Our Impact" />
        <meta property="og:description" content="Discover our community engagement initiatives that bring people together for support, development, and collective growth across Kenyan communities." />
        <meta property="og:image" content={sitting1} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-r from-green-600 to-teal-600 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Community Programs
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Building stronger communities through engagement, support, and collective development initiatives
            </p>
          </div>
        </section>

        {/* Impact Overview */}
        <section className="py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Community Impact
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Strong communities are the foundation of sustainable development. Our programs bring people together to share resources, knowledge, and support for collective growth.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-500 mb-2">15,000+</div>
                <div className="text-gray-600 dark:text-gray-400">Community Members</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-teal-500 mb-2">15</div>
                <div className="text-gray-600 dark:text-gray-400">Communities Served</div>
              </div>
              <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-blue-500 mb-2">92%</div>
                <div className="text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
              </div>
            </div>

            {/* Community Engagement Program */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="p-8">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden">
                      <img
                        src={sitting1}
                        alt="Community gathering"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    Community Engagement
                  </h3>
                  <div className="space-y-4 text-gray-600 dark:text-gray-300">
                    <p>
                      Our community engagement programs bring together diverse groups of people to discuss common challenges, share resources, and develop collective solutions for sustainable development.
                    </p>
                    <p>
                      Through regular community meetings, workshops, and collaborative projects, we foster a sense of belonging and mutual support among community members from all walks of life.
                    </p>
                    <p>
                      These gatherings serve as platforms for knowledge exchange, skill-sharing, and joint decision-making, empowering communities to take ownership of their development agenda.
                    </p>
                    <p>
                      By building social capital and strengthening community bonds, we create resilient networks that can better withstand challenges and seize opportunities for growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Program Components */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Community Meetings</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Regular gatherings where community members discuss issues, share ideas, and make collective decisions about local development.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Collaborative Projects</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Joint initiatives where community members work together on projects that benefit everyone, from infrastructure to social programs.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Support Networks</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Establishing networks of mutual aid and support where community members help each other during times of need.
                </p>
              </div>
            </div>

            {/* Impact Stories */}
            <div className="mt-16 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 p-8 md:p-12 rounded-3xl">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
                Community Impact Stories
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Village Savings Group</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    "Through our community meetings, we formed a savings group that has helped 50 families start small businesses. Now we support each other financially and have created jobs in our village."
                  </p>
                  <cite className="text-sm text-gray-500 dark:text-gray-500">- Mary, Community Leader</cite>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Youth Mentorship Program</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    "Our community gatherings brought together experienced elders and young people. Now our youth have role models and guidance for their future careers."
                  </p>
                  <cite className="text-sm text-gray-500 dark:text-gray-500">- James, Youth Participant</cite>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white">
                <h3 className="text-3xl font-bold mb-4">Strengthen Your Community</h3>
                <p className="text-xl mb-8 opacity-90">
                  Join us in building stronger, more resilient communities across Kenya through collective action and mutual support.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/donate"
                    className="bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    Support Communities
                  </a>
                  <a
                    href="/get-involved"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-colors duration-300"
                  >
                    Join a Group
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

export default CommunityImpactPage;
