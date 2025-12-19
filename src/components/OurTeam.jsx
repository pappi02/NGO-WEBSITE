import React, { useState, useEffect } from 'react';
import DataService from '../services/DataService';

const OurTeam = () => {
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
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  if (loading) {
    return (
      <div className="py-16 bg-gray-50 dark:bg-gray-900 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Loading Team...</h2>
          <div className="mt-6 w-24 h-1.5 bg-primary mx-auto rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50 dark:bg-gray-900 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Meet Our Leadership Team
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            The driving force behind our mission to empower communities.
          </p>
          <div className="mt-6 w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
            >
              <div className="relative">
                <img className="w-full h-72 object-cover object-center" src={member.image} alt={member.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                  <p className="text-lg text-primary-300 font-medium">{member.position}</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <i className="i-fa6-solid-envelope w-5 h-5 text-gray-400"></i>
                  <a href={`mailto:${member.email}`} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition-colors">
                    {member.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="i-fa6-solid-phone w-5 h-5 text-gray-400"></i>
                  <span className="text-gray-600 dark:text-gray-300">{member.phone}</span>
                </div>
                <div className="pt-4 flex justify-center space-x-6">
                  <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                    <span className="sr-only">LinkedIn</span>
                    <i className="i-fa6-brands-linkedin text-2xl"></i>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                    <span className="sr-only">Twitter</span>
                    <i className="i-fa6-brands-twitter text-2xl"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurTeam;