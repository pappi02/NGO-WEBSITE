import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataService from '../services/DataService';

const OurTeam = () => {
  const navigate = useNavigate();
  const [activeMember, setActiveMember] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const dataService = new DataService();
        const staff = await dataService.getStaff();
        setTeamMembers(staff);
      } catch (error) {
        console.error('Error fetching team members:', error);
        // Fallback to empty array or default data
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  if (loading) {
    return (
      <div className="py-5 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-2 text-center">
          <div className="text-xl font-bold text-gray-900 dark:text-white mb-4">Loading team members...</div>
        </div>
      </div>
    );
  }


  return (
    <div className="py-5 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-2">
        {/* Header Section */}
        <div className="text-center mb-4">
          <h2 className="text-xl md:text-xl font-bold text-gray-900 dark:text-white mb-2">
            Meet Our Leadership Team
          </h2>
          <p className="text-l text-gray-600 dark:text-gray-300 max-w-l mx-auto leading-relaxed">
            Our dedicated board members bring diverse expertise and unwavering commitment to 
            empowering vulnerable children and women across Kenya.
          </p>
          <div className="mt-1 w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        {/* Leadership Overview */}
        <div className="mb-2 bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-2 border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Board of Directors</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our board consists of experienced professionals from various fields, united by a common vision 
              of creating positive change in Kenyan communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-2 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl">
              <div className="w-16 h-1 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-crown text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Strategic Leadership</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Experienced leaders guiding our strategic direction and organizational development
              </p>
            </div>

            <div className="text-center p-2 bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-xl">
              <div className="w-16 h-1 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="i-fa6-solid-users text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Diverse Expertise</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Professionals from economics, business, education, and community development
              </p>
            </div>

            <div className="text-center p-2 bg-gradient-to-br from-green-500/5 to-green-500/10 rounded-xl">
              <div className="w-16 h-1 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="i-fa6-solid-heart text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Community Focus</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Deep understanding of local communities and commitment to sustainable impact
              </p>
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-1 sm:gap-2 lg:gap-2">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-primary/50 p-2 sm:p-3"
            >
              {/* Profile Image */}
              <div className="relative overflow-hidden">
                <img
                  className="w-full h-28 sm:h-32 md:h-38 object-cover group-hover:scale-105 transition-transform duration-300"
                  src={member.image}
                  alt={member.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center space-x-2">
                    <i className="i-fa6-solid-envelope text-sm"></i>
                    <span className="text-sm font-medium">{member.email}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-2 sm:p-3">
                <div className="mb-4">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <p className="text-primary font-semibold text-xs sm:text-sm">{member.position}</p>
                  </div>
                </div>

                {/* Key Information */}
                <div className="space-y-1 mb-3">
                  <div className="flex items-start space-x-2">
                    <i className="i-fa6-solid-map-marker-alt text-gray-400 text-xs mt-0.5"></i>
                    <span className="text-gray-600 dark:text-gray-300 text-xs">{member.location}</span>
                  </div>

                  <div className="flex items-start space-x-2">
                    <i className="i-fa6-solid-graduation-cap text-gray-400 text-xs mt-0.5"></i>
                    <span className="text-gray-600 dark:text-gray-300 text-xs">{member.profession}</span>
                  </div>

                  <div className="flex items-start space-x-2">
                    <i className="i-fa6-solid-briefcase text-gray-400 text-xs mt-0.5"></i>
                    <span className="text-gray-600 dark:text-gray-300 text-xs">{member.currentEmployment}</span>
                  </div>
                </div>

                {/* Bio Preview */}
                <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed mb-3 line-clamp-2">
                  {member.bio}
                </p>

                {/* Contact Information */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-2 sm:pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                      <i className="i-fa6-solid-phone text-xs"></i>
                      <span className="text-xs">{member.phone.split(' / ')[0]}</span>
                    </div>
                    <button
                      onClick={() => setActiveMember(activeMember === member.id ? null : member.id)}
                      className="text-primary hover:text-primary/80 font-medium text-xs transition-colors duration-300"
                    >
                      {activeMember === member.id ? 'Less' : 'More'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {activeMember === member.id && (
                <div className="px-3 sm:px-4 pb-3 sm:pb-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                  <div className="pt-2 sm:pt-3 space-y-2 sm:space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Education</h4>
                      <p className="text-gray-600 dark:text-gray-300 text-xs">{member.education}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Experience</h4>
                      <p className="text-gray-600 dark:text-gray-300 text-xs">{member.experience}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Contact</h4>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <i className="i-fa6-solid-envelope text-gray-400 text-xs"></i>
                          <span className="text-gray-600 dark:text-gray-300 text-xs">{member.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <i className="i-fa6-solid-phone text-gray-400 text-xs"></i>
                          <span className="text-gray-600 dark:text-gray-300 text-xs">{member.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Join Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Our leadership team is committed to transparency, accountability, and sustainable impact. 
              Learn more about how you can support our mission or get involved in our programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/get-involved')}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300"
              >
                Get Involved
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;