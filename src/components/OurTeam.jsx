import React, { useState, useEffect } from 'react';
import DataService from '../services/DataService';

const OurTeam = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);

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

    // Listen for data updates from admin dashboard
    const handleDataUpdate = (event) => {
      if (event.detail.dataType === 'staff') {
        fetchTeamMembers();
      }
    };

    window.addEventListener('dataUpdate', handleDataUpdate);

    return () => {
      window.removeEventListener('dataUpdate', handleDataUpdate);
    };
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

        <div className="grid grid-cols-6 sm:grid-cols-2 lg:grid-cols-6 gap-x-4 gap-y-6">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img className="w-full h-full object-cover object-center" src={member.image} alt={member.name} />
              </div>
              <div className="p-3 space-y-1">
                <div className="text-center font-small
                 mb-1">
                  <h3 className="text-medium font-bold text-gray-900 dark:text-white">{member.name}</h3>
                  <p className="text-medium text-primary font-3">{member.position}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="i-fa6-solid-envelope w-5 h-5 text-gray-400"></i>
                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition-colors"
                  >
                    {member.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="i-fa6-solid-phone w-5 h-5 text-gray-400"></i>
                  <span className="text-gray-600 dark:text-gray-300">{member.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMember(member);
                  }}
                  className="text-sm font-semibold text-primary hover:text-secondary transition-colors"
                >
                  See more
                </button>
                <div className="pt-4 flex justify-center space-x-6">
                  <a href="#" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-blue-600 transition-colors">
                    <span className="sr-only">LinkedIn</span>
                    <i className="i-fa6-brands-linkedin text-2xl"></i>
                  </a>
                  <a href="#" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-blue-400 transition-colors">
                    <span className="sr-only">Twitter</span>
                    <i className="i-fa6-brands-twitter text-2xl"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
        {selectedMember && (
          <StaffModal member={selectedMember} onClose={() => setSelectedMember(null)} />
        )}
    </div>
  );
};

const DetailRow = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</span>
      <span className="text-gray-800 dark:text-gray-200 leading-relaxed">{value}</span>
    </div>
  );
};

const StaffModal = ({ member, onClose }) => {
  if (!member) return null;
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-3xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
            <p className="text-primary font-semibold">{member.position}</p>
            {member.location && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{member.location}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-red-500 hover:text-white transition-colors"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <DetailRow label="Email" value={member.email} />
            <DetailRow label="Phone" value={member.phone} />
            <DetailRow label="Education" value={member.education} />
            <DetailRow label="Profession" value={member.profession} />
            <DetailRow label="Current Employment" value={member.currentEmployment} />
            <DetailRow label="Experience" value={member.experience} />
          </div>

          {member.bio && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">About</h4>
              <p className="text-gray-700 dark:text-gray-200 leading-relaxed">{member.bio}</p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;