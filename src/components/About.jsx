import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Target,
  Eye,
  Users,
  Cog,
  GraduationCap,
  Heart,
  HandHeart,
  Scale,
  Shield,
  Lightbulb,
  Network,
  BookOpen,
  Megaphone,
  Handshake,
  Compass,
  Sparkles,
  Globe
} from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  const handleGetInvolved = () => {
    navigate('/get-involved');
  };

  const handleLearnMore = () => {
    navigate('/projects');
  };

  const handleDonate = () => {
    navigate('/donate');
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/10 via-white to-secondary/10 dark:from-primary/5 dark:via-gray-900 dark:to-secondary/5 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Globe className="w-4 h-4 mr-2" />
              About Our Foundation
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Mary Nyangweso
              <span className="block text-primary">Foundation</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              A registered Kenyan non-profit organization dedicated to empowering vulnerable communities
              through education, healthcare, economic opportunities, and human rights advocacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleGetInvolved}
                className="px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Involved
              </button>
              <button
                onClick={handleLearnMore}
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Purpose
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Driving sustainable change through strategic interventions and community empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="group bg-gradient-to-br from-primary/5 to-primary/10 p-8 md:p-10 rounded-2xl border border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                To empower vulnerable communities by promoting access to quality education, healthcare,
                economic opportunities, and human rights. We create awareness, provide comprehensive
                support, and advocate for those affected by social injustices.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 md:p-10 rounded-2xl border border-secondary/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                A Kenya where every individual has equal access to opportunities, where poverty is
                eradicated, gender-based violence eliminated, and human rights universally respected
                and protected through sustainable community development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas & Operations */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Impact & Operations
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive support systems designed to create lasting positive change
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Who We Serve</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                We are dedicated to supporting the most vulnerable members of our society:
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-3 rounded-lg bg-primary/5">
                  <Heart className="w-5 h-5 text-primary mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Caregivers for vulnerable groups</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-secondary/5">
                  <Users className="w-5 h-5 text-secondary mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Children and youth</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-green-500/5">
                  <HandHeart className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Low-income families</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-purple-500/5">
                  <Shield className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Women and girls</span>
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Cog className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">How We Work</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                We operate as a comprehensive support network through:
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-3 rounded-lg bg-primary/5">
                  <Network className="w-5 h-5 text-primary mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Network coordination for NGOs/CBOs</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-secondary/5">
                  <GraduationCap className="w-5 h-5 text-secondary mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Educational support and sponsorship</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-green-500/5">
                  <BookOpen className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Learning materials provision</span>
                </div>
                <div className="flex items-center p-3 rounded-lg bg-purple-500/5">
                  <Megaphone className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">Advocacy and information services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Programs */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Programs
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Strategic initiatives designed to address critical needs and create sustainable impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="group bg-gradient-to-br from-primary/5 to-primary/10 p-6 md:p-8 rounded-2xl border border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Education Access</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Promoting quality education from primary to technical levels through sponsorship
                programs, educational materials, and comprehensive support for vulnerable children.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-secondary/5 to-secondary/10 p-6 md:p-8 rounded-2xl border border-secondary/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Healthcare Support</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Providing integrated healthcare services and developing health facilities
                to support those affected by trauma with dignity and comprehensive care.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-green-500/5 to-green-500/10 p-6 md:p-8 rounded-2xl border border-green-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <HandHeart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Economic Empowerment</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Empowering women through grants for micro-enterprises, business training,
                and financial literacy programs to create sustainable livelihoods.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-purple-500/5 to-purple-500/10 p-6 md:p-8 rounded-2xl border border-purple-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Scale className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Legal Protection</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Supporting victims of injustice through legal aid, court representation,
                and advocacy for policy reforms that protect human rights.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-yellow-500/5 to-yellow-500/10 p-6 md:p-8 rounded-2xl border border-yellow-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Prevention & Awareness</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Creating awareness among youth to prevent exploitation and violence through
                education, workshops, and community engagement programs.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-red-500/5 to-red-500/10 p-6 md:p-8 rounded-2xl border border-red-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Youth Development</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Comprehensive programs for young people including mentorship, skills training,
                and leadership development to build resilient communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Initiatives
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
                  <Scale className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Legal Aid Program</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Justice & Rights</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Providing legal support and advocacy for victims of injustice, ensuring
                access to justice and protection of human rights through comprehensive legal aid.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Free legal representation
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  Court accompaniment services
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Legal awareness education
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
                Integrated healthcare services and facility development to provide
                dignified care and support for those affected by trauma and health challenges.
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

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/10 via-white to-secondary/10 dark:from-primary/5 dark:via-gray-900 dark:to-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Join Our Mission
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Together, we can create lasting change in communities across Kenya.
              Your support helps us empower the vulnerable and build a more equitable society.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={handleDonate}
              className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Donate Now
            </button>
            <button
              onClick={handleGetInvolved}
              className="w-full sm:w-auto px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300"
            >
              Get Involved
            </button>
            <button
              onClick={handleLearnMore}
              className="w-full sm:w-auto px-8 py-4 bg-gray-600 text-white rounded-xl font-semibold text-lg hover:bg-gray-700 transition-all duration-300"
            >
              Learn More
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Megaphone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Advocacy</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We advocate for policy changes that benefit vulnerable populations through engagement with government and stakeholders.
              </p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Handshake className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Partnerships</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We build strategic partnerships and mobilize resources to sustain our programs and expand our impact.
              </p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Network className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Network Building</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                We coordinate with NGOs, CBOs, and community organizations to create a unified approach to social challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Principles */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Foundation
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Core values that guide our work and define our commitment to creating positive change
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="group text-center p-6 md:p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border border-primary/20 hover:shadow-xl transition-all duration-300">
              <div className="w-18 h-18 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Compassion</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We approach every individual with empathy, understanding, and genuine care for their wellbeing and dignity.
              </p>
            </div>

            <div className="group text-center p-6 md:p-8 bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-2xl border border-secondary/20 hover:shadow-xl transition-all duration-300">
              <div className="w-18 h-18 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Integrity</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We maintain the highest standards of honesty, transparency, and ethical conduct in all our activities and relationships.
              </p>
            </div>

            <div className="group text-center p-6 md:p-8 bg-gradient-to-br from-green-500/5 to-green-500/10 rounded-2xl border border-green-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-18 h-18 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Inclusivity</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We ensure equal access to our services regardless of background, gender, or circumstances, embracing diversity.
              </p>
            </div>

            <div className="group text-center p-6 md:p-8 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-2xl border border-purple-500/20 hover:shadow-xl transition-all duration-300">
              <div className="w-18 h-18 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We continuously seek creative and effective solutions to address complex social challenges and improve our impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;



