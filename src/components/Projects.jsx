import React, { useState, useEffect, useMemo } from 'react';
import DataService from '../services/DataService';
import LoadingSpinner from './LoadingSpinner';
import { Link } from 'react-router-dom';

// Import local NGO images
import girlEducation from '../assets/images/girl education initiative.jpg';
import womenSkills from '../assets/images/women skills training.jpg';
import childHealthcare from '../assets/images/child healthcare access.jpg';
import orphanSupport from '../assets/images/orphan support program.jpg';
import economicEmpowerment from '../assets/images/economic empowerment for single mothers.avif';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const dataService = new DataService();
        const projectsData = await dataService.getProjects();
        // Replace image URLs with local images based on project id or title
        const updatedProjects = projectsData.map(project => {
          switch (project.id) {
            case 1:
              return { ...project, image: girlEducation };
            case 2:
              return { ...project, image: womenSkills };
            case 3:
              return { ...project, image: childHealthcare };
            case 4:
              return { ...project, image: orphanSupport };
            case 5:
              return { ...project, image: economicEmpowerment };
            default:
              return project;
          }
        });
        setProjects(updatedProjects);
      } catch (err) {
        console.error('Error loading projects:', err);
        setError('Failed to load projects. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProjects();

    // Listen for data updates from admin dashboard
    const handleDataUpdate = (event) => {
      if (event.detail.dataType === 'projects') {
        loadProjects();
      }
    };

    window.addEventListener('dataUpdate', handleDataUpdate);

    return () => {
      window.removeEventListener('dataUpdate', handleDataUpdate);
    };
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      'ongoing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'completed': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'planned': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'paused': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return status && colors[status.toLowerCase()] ? colors[status.toLowerCase()] : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const filteredProjects = useMemo(() => {
    if (selectedStatus === 'all') return projects;
    return projects.filter(project => project.status === selectedStatus);
  }, [projects, selectedStatus]);

  const statusCounts = useMemo(() => {
    const counts = { all: projects.length, ongoing: 0, completed: 0, planned: 0, paused: 0 };
    projects.forEach(project => {
      if (counts.hasOwnProperty(project.status)) {
        counts[project.status]++;
      }
    });
    return counts;
  }, [projects]);

  if (loading) {
    return (
      <section id="projects" className="py-12 sm:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Our Projects</h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400">
              Discover the initiatives we're leading to make a positive impact.
            </p>
          </div>
          <div className="mt-8 sm:mt-12 flex justify-center">
            <LoadingSpinner />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="projects" className="py-12 sm:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Our Projects</h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-12 sm:py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Our Projects</h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Discover the initiatives we're leading to make a positive impact.
          </p>
        </div>
        
        {/* Status Filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStatus === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            All ({statusCounts.all})
          </button>
          <button
            onClick={() => setSelectedStatus('ongoing')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStatus === 'ongoing'
                ? 'bg-blue-500 text-white'
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800'
            }`}
          >
            Ongoing ({statusCounts.ongoing})
          </button>
          <button
            onClick={() => setSelectedStatus('completed')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStatus === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800'
            }`}
          >
            Completed ({statusCounts.completed})
          </button>
          <button
            onClick={() => setSelectedStatus('planned')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStatus === 'planned'
                ? 'bg-yellow-500 text-white'
                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:hover:bg-yellow-800'
            }`}
          >
            Planned ({statusCounts.planned})
          </button>
          <button
            onClick={() => setSelectedStatus('paused')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStatus === 'paused'
                ? 'bg-red-500 text-white'
                : 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800'
            }`}
          >
            Paused ({statusCounts.paused})
          </button>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
              <img src={project.image} alt={project.title} className="w-full h-40 sm:h-56 object-cover" />
              <div className="p-4 sm:p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400 flex-grow">{project.description}</p>

                {project.impact && (
                  <div className="mt-3 sm:mt-4">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Impact:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.impact}</p>
                  </div>
                )}

                <div className="mt-4 sm:mt-6">
                  <Link to={`/projects/${project.id}`} className="text-primary hover:text-yellow-600 font-semibold">
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
