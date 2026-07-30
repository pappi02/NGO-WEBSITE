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
      <div className="py-16 bg-white dark:bg-gray-900 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Loading Team...</h2>
          <div className="mt-6 w-24 h-1.5 bg-orange-500 mx-auto rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white dark:bg-gray-900 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-sm font-bold tracking-widest text-orange-500 uppercase">
            Our Team
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white">
            Meet Our Leadership Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-gray-600 dark:text-gray-300">
            A dedicated group of professionals working together to create lasting change in our communities.
          </p>
          <div className="mt-6 w-16 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        {/* Responsive grid: 2 cols on mobile, 2 on tablet, 3 on medium, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} onSelect={setSelectedMember} />
          ))}
        </div>
      </div>

      {selectedMember && (
        <StaffModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Shared icon set (outline style, orange accent) used across cards & modal
// ---------------------------------------------------------------------------
const TeamIcon = ({ name, className }) => {
  switch (name) {
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 6 8.5 7 8.5-7" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3.5 9.75h3V20h-3V9.75zM9.75 9.75h2.88v1.42h.04c.4-.75 1.38-1.55 2.85-1.55 3.05 0 3.61 2 3.61 4.6V20h-3v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V20h-2.96V9.75z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M19.6 7.55c.01.17.01.35.01.52 0 5.3-4.03 11.4-11.4 11.4-2.27 0-4.38-.66-6.16-1.81.32.04.63.05.96.05a8.06 8.06 0 0 0 5-1.72 4.03 4.03 0 0 1-3.76-2.8c.25.04.5.07.77.07.37 0 .73-.05 1.07-.14A4.02 4.02 0 0 1 2.9 9.16v-.05c.55.3 1.18.49 1.85.51a4.02 4.02 0 0 1-1.79-3.35c0-.74.2-1.42.55-2.01a11.42 11.42 0 0 0 8.29 4.2 4.54 4.54 0 0 1-.1-.92 4.02 4.02 0 0 1 6.96-2.75 7.93 7.93 0 0 0 2.56-.98 4.03 4.03 0 0 1-1.77 2.22 8.06 8.06 0 0 0 2.32-.63 8.3 8.3 0 0 1-2.02 2.1z" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      );
    default:
      return null;
  }
};

// ---------------------------------------------------------------------------
// Team member card (used in both the grid and the mobile slider)
// ---------------------------------------------------------------------------
const TeamCard = ({ member, onSelect }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={() => onSelect(member)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(member);
      }
    }}
    className="group h-full bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl hover:shadow-orange-100 dark:hover:shadow-none border border-gray-100 dark:border-gray-700 p-6 flex flex-col items-center text-center transform hover:-translate-y-1.5 transition-all duration-300 ease-in-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
  >
    {/* Circular image with soft orange accent ring */}
    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr from-orange-400 via-orange-200 to-transparent">
      <div className="w-full h-full rounded-full p-1 bg-white dark:bg-gray-800">
        <img
          className="w-full h-full rounded-full object-cover object-center"
          src={member.image}
          alt={member.name}
        />
      </div>
    </div>

    <div className="mt-4">
      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">{member.name}</h3>
      <p className="text-sm font-semibold text-orange-500">{member.position}</p>
    </div>

    <div className="mt-3 w-full border-t border-gray-100 dark:border-gray-700 pt-3 space-y-2">
      <div className="flex items-center justify-center gap-2 text-sm">
        <TeamIcon name="mail" className="w-4 h-4 text-orange-500 shrink-0" />
        <a
          href={`mailto:${member.email}`}
          onClick={(e) => e.stopPropagation()}
          className="text-gray-600 dark:text-gray-300 hover:text-orange-500 transition-colors truncate"
        >
          {member.email}
        </a>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm">
        <TeamIcon name="phone" className="w-4 h-4 text-orange-500 shrink-0" />
        <span className="text-gray-600 dark:text-gray-300">{member.phone}</span>
      </div>
    </div>

    <div className="mt-4 flex items-center justify-center gap-3">
      <a
        href="#"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${member.name} on LinkedIn`}
        className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
      >
        <TeamIcon name="linkedin" className="w-4 h-4" />
      </a>
      <a
        href="#"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${member.name} on Twitter`}
        className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
      >
        <TeamIcon name="twitter" className="w-4 h-4" />
      </a>
      <a
        href="#"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${member.name} website`}
        className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
      >
        <TeamIcon name="globe" className="w-4 h-4" />
      </a>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Staff detail modal — logic unchanged, restyled to match the white/orange theme
// ---------------------------------------------------------------------------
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
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-orange-400 via-orange-200 to-transparent shrink-0">
              <div className="w-full h-full rounded-full p-0.5 bg-white dark:bg-gray-900">
                <img
                  className="w-full h-full rounded-full object-cover object-center"
                  src={member.image}
                  alt={member.name}
                />
              </div>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
              <p className="text-orange-500 font-semibold">{member.position}</p>
              {member.location && (
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{member.location}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-10 w-10 shrink-0 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-orange-500 hover:text-white transition-colors"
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
              className="px-5 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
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