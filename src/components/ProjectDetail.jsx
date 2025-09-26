import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DataService from '../services/DataService';
import LoadingSpinner from './LoadingSpinner';
import ProgressBar from './ProgressBar';

// Import local NGO images (same as Projects.jsx)
import girlEducation from '../assets/images/girl education initiative.jpg';
import womenSkills from '../assets/images/women skills training.jpg';
import childHealthcare from '../assets/images/child healthcare access.jpg';
import orphanSupport from '../assets/images/orphan support program.jpg';
import economicEmpowerment from '../assets/images/economic empowerment for single mothers.avif';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProject = async () => {
      try {
        const dataService = new DataService();
        const projectsData = await dataService.getProjects();
        const foundProject = projectsData.find(p => p.id === parseInt(id));

        if (!foundProject) {
          setError('Project not found');
          return;
        }

        // Map local images
        const imageMap = {
          1: girlEducation,
          2: womenSkills,
          3: childHealthcare,
          4: orphanSupport,
          5: economicEmpowerment
        };

        const projectWithImage = { ...foundProject, image: imageMap[foundProject.id] || foundProject.image };
        setProject(projectWithImage);
      } catch (err) {
        console.error('Error loading project:', err);
        setError('Failed to load project. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const getStatusColor = (status) => {
    const colors = {
      'ongoing': 'bg-blue-500',
      'completed': 'bg-green-500',
      'planned': 'bg-yellow-500',
      'paused': 'bg-red-500'
    };
    return colors[status.toLowerCase()] || 'bg-gray-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error</h1>
          <p className="text-red-600 dark:text-red-400 mb-8">{error}</p>
          <Link to="/projects" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project Not Found</h1>
          <Link to="/projects" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <div className="flex items-center justify-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(project.status)} text-white`}>
                {project.status}
              </span>
              <span className="text-lg">{project.category}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About This Project</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Impact Section */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Impact & Results</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{project.impact}</p>

                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Volunteers Involved</h4>
                    <p className="text-3xl font-bold text-primary">{project.volunteers}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Project Status</h4>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white capitalize">{project.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Funding Progress */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Funding Progress</h3>
              <ProgressBar progress={project.progress} />
              <div className="mt-4 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>Raised: KES {project.raised.toLocaleString()}</span>
                <span>Goal: KES {project.goal.toLocaleString()}</span>
              </div>
              <div className="mt-2 text-right">
                <span className="text-lg font-semibold text-primary">{project.progress}% Complete</span>
              </div>
            </div>

            {/* Donation Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Support This Project</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Your donation helps us continue making a difference in communities across Kenya.
              </p>
              <Link
                to="/donate"
                className="w-80% bg-primary text-white text-center py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors font-semibold block"
              >
                Donate Now
              </Link>
            </div>

            {/* Back to Projects */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <Link
                to="/projects"
                className="text-primary hover:text-yellow-600 font-semibold flex items-center"
              >
                ← Back to All Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
