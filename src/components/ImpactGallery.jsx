
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  X,
  BookOpen,
  Heart,
  Users,
  Building2,
  Shield,
  Home,
  GraduationCap,
  AlertTriangle,
  Target,
  Eye,
  Share2,
  ExternalLink
} from 'lucide-react';

// Import local NGO images
import feeding1 from '../assets/images/feeding1.jpg';
import feeding2 from '../assets/images/feeding2.jpg';
import feeding3 from '../assets/images/feeding3.jpg';
import lunch1 from '../assets/images/lunch1.jpg';
import lunch2 from '../assets/images/lunch2.jpg';
import lunch3 from '../assets/images/lunch3.jpg';
import uniformed1 from '../assets/images/uniformed1.jpg';
import uniformed2 from '../assets/images/uniformed2.jpg';
import uniformed3 from '../assets/images/uniformed3.jpg';
import uniformed4 from '../assets/images/uniformed4.jpg';
import sitting1 from '../assets/images/sitting1.jpg';
import women1 from '../assets/images/women1.jpg';
import women2 from '../assets/images/women2.jpg';
import womenchild1 from '../assets/images/womenchild1.jpg';
import womenchild2 from '../assets/images/womenchild2.jpg';
import womenchild3 from '../assets/images/womenchild3.jpg';
import womenchil4 from '../assets/images/womenchil4.jpg';

const ImpactGallery = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Sample impact photos with categories using local NGO images
  const impactPhotos = [
    {
      id: 1,
      src: feeding1,
      alt: 'Feeding program for children',
      category: 'Welfare',
      title: 'Feeding Program',
      description: 'Providing nutritious meals to vulnerable children'
    },
    {
      id: 2,
      src: feeding2,
      alt: 'Feeding program for children',
      category: 'Welfare',
      title: 'Feeding Program',
      description: 'Providing nutritious meals to vulnerable children'
    },
    {
      id: 3,
      src: feeding3,
      alt: 'Feeding program for children',
      category: 'Welfare',
      title: 'Feeding Program',
      description: 'Providing nutritious meals to vulnerable children'
    },
    {
      id: 4,
      src: lunch1,
      alt: 'School lunch program',
      category: 'Welfare',
      title: 'School Lunch Program',
      description: 'Ensuring children receive proper nutrition at school'
    },
    {
      id: 5,
      src: lunch2,
      alt: 'School lunch program',
      category: 'Welfare',
      title: 'School Lunch Program',
      description: 'Ensuring children receive proper nutrition at school'
    },
    {
      id: 6,
      src: lunch3,
      alt: 'School lunch program',
      category: 'Welfare',
      title: 'School Lunch Program',
      description: 'Ensuring children receive proper nutrition at school'
    },
    {
      id: 7,
      src: uniformed1,
      alt: 'Children in school uniforms',
      category: 'Education',
      title: 'School Uniform Support',
      description: 'Providing uniforms to ensure children can attend school'
    },
    {
      id: 8,
      src: uniformed2,
      alt: 'Children in school uniforms',
      category: 'Education',
      title: 'School Uniform Support',
      description: 'Providing uniforms to ensure children can attend school'
    },
    {
      id: 9,
      src: uniformed3,
      alt: 'Children in school uniforms',
      category: 'Education',
      title: 'School Uniform Support',
      description: 'Providing uniforms to ensure children can attend school'
    },
    {
      id: 10,
      src: uniformed4,
      alt: 'Children in school uniforms',
      category: 'Education',
      title: 'School Uniform Support',
      description: 'Providing uniforms to ensure children can attend school'
    },
    {
      id: 11,
      src: sitting1,
      alt: 'Community gathering',
      category: 'Community',
      title: 'Community Engagement',
      description: 'Bringing communities together for support and development'
    },
    {
      id: 12,
      src: women1,
      alt: 'Women empowerment program',
      category: 'Empowerment',
      title: 'Women Empowerment',
      description: 'Empowering women through education and skills training'
    },
    {
      id: 13,
      src: women2,
      alt: 'Women empowerment program',
      category: 'Empowerment',
      title: 'Women Empowerment',
      description: 'Empowering women through education and skills training'
    },
    {
      id: 14,
      src: womenchild1,
      alt: 'Women and children support program',
      category: 'Empowerment',
      title: 'Women & Children Support',
      description: 'Supporting women and their children in vulnerable situations'
    },
    {
      id: 15,
      src: womenchild2,
      alt: 'Women and children support program',
      category: 'Empowerment',
      title: 'Women & Children Support',
      description: 'Supporting women and their children in vulnerable situations'
    },
    {
      id: 16,
      src: womenchild3,
      alt: 'Women and children support program',
      category: 'Empowerment',
      title: 'Women & Children Support',
      description: 'Supporting women and their children in vulnerable situations'
    },
    {
      id: 17,
      src: womenchil4,
      alt: 'Women and children support program',
      category: 'Empowerment',
      title: 'Women & Children Support',
      description: 'Supporting women and their children in vulnerable situations'
    }
  ];

  const categories = [
    { name: 'All', icon: Target },
    { name: 'Education', icon: BookOpen },
    { name: 'Healthcare', icon: Heart },
    { name: 'Empowerment', icon: Users },
    { name: 'Community', icon: Building2 },
    { name: 'Infrastructure', icon: Shield },
    { name: 'Welfare', icon: Home },
    { name: 'Legal Aid', icon: Shield },
    { name: 'Housing', icon: Home },
    { name: 'Youth', icon: GraduationCap },
    { name: 'Emergency', icon: AlertTriangle }
  ];

  const filteredPhotos = activeCategory === 'All' 
    ? impactPhotos 
    : impactPhotos.filter(photo => photo.category === activeCategory);

  // Auto-rotate photos every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prevIndex) => 
        (prevIndex + 1) % filteredPhotos.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [filteredPhotos.length]);

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  const getPhotoPosition = (index, total) => {
    const positions = [
      { top: '10%', left: '15%', width: '25%', height: '30%', zIndex: 1 },
      { top: '5%', right: '20%', width: '20%', height: '25%', zIndex: 2 },
      { top: '40%', left: '5%', width: '22%', height: '35%', zIndex: 1 },
      { top: '35%', right: '10%', width: '18%', height: '30%', zIndex: 2 },
      { top: '70%', left: '25%', width: '20%', height: '25%', zIndex: 1 },
      { top: '65%', right: '5%', width: '25%', height: '30%', zIndex: 2 },
      { top: '20%', left: '50%', width: '15%', height: '20%', zIndex: 3 },
      { top: '55%', left: '45%', width: '18%', height: '25%', zIndex: 1 },
      { top: '15%', right: '35%', width: '16%', height: '22%', zIndex: 2 },
      { top: '75%', left: '70%', width: '20%', height: '20%', zIndex: 1 }
    ];
    
    return positions[index % positions.length];
  };

  return (
    <section className="py-6 md:py-8 lg:py-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(244,196,48,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(42,157,143,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_80%,rgba(138,43,226,0.2),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8 lg:mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-4 md:mb-6 lg:mb-8 shadow-xl transform hover:scale-105 transition-all duration-300">
            <Camera className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4 lg:mb-6">
            Our Impact in Pictures
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
            Witness the transformative change we're creating across Kenya through our programs and initiatives.
          </p>
          <div className="w-16 h-1 md:w-20 md:h-1.5 lg:w-24 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 md:mt-6 lg:mt-8 rounded-full"></div>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
                activeCategory === category.name
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-primary hover:text-primary'
              }`}
            >
              <category.icon className="w-4 h-4 md:w-5 md:h-5" />
              {category.name}
            </button>
          ))}
        </div>

        {/* Photo Collage - Modern Masonry Layout */}
        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl overflow-hidden shadow-2xl">
          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-4 md:p-6 min-h-[500px] md:min-h-[600px]">
            {filteredPhotos.slice(0, 12).map((photo, index) => {
              // Define varied grid positions and sizes
              const masonryConfig = [
                { col: 'md:col-span-2', row: 'md:row-span-2', rotation: 'rotate-2' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: '-rotate-3' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: 'rotate-1' },
                { col: 'col-span-1', row: 'md:row-span-2', rotation: '-rotate-2' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: 'rotate-3' },
                { col: 'md:col-span-2', row: 'md:row-span-1', rotation: '-rotate-1' },
                { col: 'col-span-1', row: 'md:row-span-2', rotation: 'rotate-2' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: '-rotate-3' },
                { col: 'md:col-span-2', row: 'md:row-span-1', rotation: 'rotate-1' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: '-rotate-2' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: 'rotate-3' },
                { col: 'col-span-1', row: 'md:row-span-1', rotation: '-rotate-1' }
              ];

              const config = masonryConfig[index % masonryConfig.length];

              return (
                <div
                  key={photo.id}
                  className={`${config.col} ${config.row} group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ${config.rotation} hover:rotate-0`}
                  onClick={() => handlePhotoClick(photo)}
                >
                  <div className="relative w-full h-full">
                    {/* Image */}
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Category Badge - Top Left */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        {photo.category}
                      </span>
                    </div>

                    {/* Content - Bottom */}
                    <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-white text-sm md:text-base font-bold mb-1">{photo.title}</h3>
                      <p className="text-white/90 text-xs md:text-sm line-clamp-2">{photo.description}</p>
                    </div>

                    {/* Expand Icon - Center */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6v12h12v-6m0-6v6m0 0l4-4m-4 4H14" />
                        </svg>
                      </div>
                    </div>

                    {/* Border Highlight on Hover */}
                    <div className="absolute inset-0 border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* View All Button */}
          <div className="flex justify-center pb-6">
            <button
              onClick={() => {
                // You could add pagination or modal view all here
              }}
              className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Photos ({filteredPhotos.length})
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary/80 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">{impactPhotos.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Impact Stories</div>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-r from-secondary to-secondary/80 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-secondary mb-2">{categories.length - 1}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Program Areas</div>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-green-500 mb-2">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Active Programs</div>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-purple-500 mb-2">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Transparency</div>
          </div>
        </div>
      </div>

      {/* Photo Modal - Enhanced Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl animate-scaleIn">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-primary transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:scale-110 shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col md:flex-row h-full">
              {/* Image */}
              <div className="md:w-2/3 bg-black">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="w-full h-64 md:h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Details */}
              <div className="md:w-1/3 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {selectedPhoto.category}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {selectedPhoto.description}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/impact/${selectedPhoto.category.toLowerCase()}`)}
                    className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 shadow-lg"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Learn More
                  </button>
                  <button
                    onClick={() => {
                      const url = window.location.origin + `/impact/${selectedPhoto.category.toLowerCase()}`;
                      navigator.clipboard.writeText(url).then(() => {
                        alert('Link copied to clipboard!');
                      });
                    }}
                    className="px-6 py-3 border-2 border-primary text-primary dark:text-primary hover:bg-primary hover:text-white dark:hover:text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
                  >
                    <Share2 className="w-5 h-5" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default ImpactGallery;


