import React from 'react';

const About = () => {
  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-secondary/5 dark:from-primary/10 dark:via-gray-900 dark:to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-base text-primary font-semibold tracking-wide uppercase mb-4">About Us</h1>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Mary Nyangweso Foundation
            </h2>
            <p className="max-w-4xl mx-auto text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              A registered Kenyan non-profit organization dedicated to promoting access to quality education, 
              healthcare services, welfare services, poverty relief, and the promotion of human rights. 
              We are committed to empowering vulnerable children and women across Kenya through 
              comprehensive support programs and sustainable development initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mr-4">
                  <i className="i-fa6-solid-bullseye text-white text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                To promote access to quality education, healthcare services, welfare services, 
                poverty relief, and the promotion of human rights. We strive to create awareness 
                among vulnerable populations, empower women through economic opportunities, 
                and provide comprehensive support to those affected by gender-based injustices.
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 rounded-2xl border border-secondary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="i-fa6-solid-eye text-white text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                A Kenya where every vulnerable child and woman has access to quality education, 
                healthcare, economic opportunities, and legal protection. We envision communities 
                where gender-based violence is eliminated, poverty is reduced, and human rights 
                are universally respected and protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Objectives */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Main Objectives</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We are committed to comprehensive support across multiple areas to create lasting positive change
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-graduation-cap text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quality Education</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Promoting access to quality education from primary to technical levels, 
                providing educational materials and sponsorship programs for vulnerable children.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-heart-pulse text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Healthcare Services</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Providing integrated healthcare services through innovative programs and 
                development of health facilities to treat sexually assaulted individuals.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-home text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Welfare Services</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Building temporary homes and housing for the homeless who are victims 
                of gender-based violence, providing safe spaces for recovery.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-hand-holding-dollar text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Poverty Relief</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Empowering women to receive second chances through grants for micro, 
                small, or medium enterprises to help them fend for their families.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-scale-balanced text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Human Rights</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Supporting those affected by gender-based injustices by confronting 
                issues and providing legal aid in courts of law.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6">
                <i className="i-fa6-solid-shield-halved text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Awareness & Prevention</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Creating awareness among young girls and boys to change and avoid 
                situations that make them vulnerable to exploitation and violence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specific Programs */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Specific Programs</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Detailed initiatives designed to address specific needs in our communities
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-r from-primary/5 to-transparent p-8 rounded-2xl border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Youth Awareness & Empowerment Program
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Creating awareness among young girls and boys towards changing and avoiding situations 
                that make them vulnerable. This program focuses on education, prevention, and 
                empowerment through workshops, mentorship, and community engagement.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Educational workshops on personal safety and rights</li>
                <li>Mentorship programs for vulnerable youth</li>
                <li>Community awareness campaigns</li>
                <li>Peer support networks</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-secondary/5 to-transparent p-8 rounded-2xl border-l-4 border-secondary">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Women Economic Empowerment Initiative
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Empowering affected women to receive a second chance to apply for grants to establish 
                micro, small, or medium enterprises so that they can fend for their families and themselves.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Business development training and mentorship</li>
                <li>Access to microfinance and grant opportunities</li>
                <li>Market linkage and networking support</li>
                <li>Financial literacy and management training</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-green-500/5 to-transparent p-8 rounded-2xl border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Legal Aid & Justice Support Program
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Support those affected by gender-based injustices by confronting and providing 
                legal aid in a court of law. We ensure access to justice for the most vulnerable.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Free legal representation and consultation</li>
                <li>Court accompaniment and support services</li>
                <li>Legal awareness and education programs</li>
                <li>Advocacy for policy and legal reforms</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-500/5 to-transparent p-8 rounded-2xl border-l-4 border-purple-500">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Safe Housing & Shelter Program
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Building temporary homes and housing to the homeless who are victims of gender-based 
                violence. Providing safe spaces for healing, recovery, and rebuilding lives.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Emergency shelter and temporary housing</li>
                <li>Transitional housing programs</li>
                <li>Counseling and psychosocial support</li>
                <li>Life skills training and reintegration support</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-red-500/5 to-transparent p-8 rounded-2xl border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Integrated Healthcare Services
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Providing integrated healthcare services through innovative programs and development 
                of health facilities to help treat sexually assaulted individuals with dignity and care.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Specialized medical care and treatment</li>
                <li>Mental health counseling and therapy</li>
                <li>Preventive healthcare and wellness programs</li>
                <li>Health facility development and improvement</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-yellow-500/5 to-transparent p-8 rounded-2xl border-l-4 border-yellow-500">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Education Sponsorship Program
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Supporting gender-based violence children to access education from primary level to 
                technical level through sponsorship and providing of education materials.
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>Full scholarship programs for vulnerable children</li>
                <li>Educational materials and supplies provision</li>
                <li>Technical and vocational training support</li>
                <li>Career guidance and mentorship programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Advocacy & Policy */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Advocacy & Policy Engagement</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We actively engage with government entities and stakeholders to promote our objectives
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mr-4">
                  <i className="i-fa6-solid-megaphone text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Policy Advocacy</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We take steps through personal or written appeals, private meetings, public meetings, 
                or representations to Parliament, government entities, and other bodies to promote 
                our organizational objectives and advocate for policy changes that benefit vulnerable populations.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="i-fa6-solid-handshake text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Resource Mobilization</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We raise, secure, and utilize funds for the attainment of our organizational objectives, 
                and engage in activities that are incidental or conducive to achieving these goals. 
                This includes partnerships, grants, and sustainable funding strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Principles */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Values & Principles</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The core principles that guide our work and define our commitment to the communities we serve
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-heart text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Compassion</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We approach every individual with empathy, understanding, and genuine care for their wellbeing.
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-xl">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-shield-halved text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Integrity</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We maintain the highest standards of honesty, transparency, and ethical conduct in all our activities.
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-500/5 to-green-500/10 rounded-xl">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-users text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Inclusivity</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We ensure equal access to our services regardless of background, gender, or circumstances.
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-xl">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-rocket text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We continuously seek creative and effective solutions to address complex social challenges.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;



