import React from 'react';
import ImpactGallery from '../components/ImpactGallery';
import ImpactStats from '../components/ImpactStats';
import { Shield, HandHeart, GraduationCap, Heart } from 'lucide-react';

const ImpactPage = () => {
  return (
    <div className="min-h-screen">
        <ImpactStats />
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Programs
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Key programs making a difference in communities across Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Youth Empowerment</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Prevention & Development</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Comprehensive programs creating awareness among young people to prevent exploitation
                and violence through education, workshops, and community engagement.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Educational workshops on personal safety
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  Mentorship and peer support networks
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Community awareness campaigns
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <HandHeart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Women's Economic Initiative</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Business & Financial Support</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Empowering women through grants, business training, and financial literacy
                programs to create sustainable livelihoods and economic independence.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Business development training
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  Access to microfinance and grants
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Market linkage and networking
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Nursery School Program</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Early Childhood Education</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                A nursery school for children from poor backgrounds and orphans, providing early childhood education, nutrition, healthcare, and a safe learning environment.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Qualified teachers and educational materials
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  Nutritious meals and healthcare support
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Safe playground facilities and transportation
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-purple-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Healthcare Services</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Medical & Wellness Support</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Integrated healthcare services and facility development to provide dignified care and support for those affected by trauma and health challenges.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Specialized medical care
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  Mental health counseling
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Health facility development
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ImpactGallery />
    </div>
  );
};

export default ImpactPage;
