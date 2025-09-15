
import React, { useState, useEffect } from 'react';

// Import local NGO images
import classroomChildren from '../assets/images/classroom children.webp';
import classroomWindow from '../assets/images/classroomwindow.webp';
import familyChildren from '../assets/images/family children.jpg';
import volunteersPlanting from '../assets/images/group-happy-african-volunteers-planting-tree-park-africa-volunteering-charity-people-ecology-concept.jpg';
import handsIn from '../assets/images/hands in.webp';
import healthCareKid from '../assets/images/helth care kid.jpg';
import healthcare1 from '../assets/images/helthcare1.jpg';
import kidCarried from '../assets/images/kid carried.jpg';
import loveHands from '../assets/images/love hands.jpg';
import uniformChildren from '../assets/images/uniform children.jpg';
import vaccine from '../assets/images/vaccine.jpg';
import womenEmpowerment from '../assets/images/women empowerment.jpeg';

const ImpactGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Sample impact photos with categories using local NGO images
  const impactPhotos = [
    {
      id: 1,
      src: classroomChildren,
      alt: 'Children learning in classroom',
      category: 'Education',
      title: 'Quality Education',
      description: 'Providing access to quality education for vulnerable children'
    },
    {
      id: 2,
      src: healthCareKid,
      alt: 'Medical checkup for child',
      category: 'Healthcare',
      title: 'Healthcare Services',
      description: 'Delivering essential healthcare services to communities'
    },
    {
      id: 3,
      src: womenEmpowerment,
      alt: 'Women empowerment workshop',
      category: 'Empowerment',
      title: 'Women Empowerment',
      description: 'Empowering women through skills training and support'
    },
    {
      id: 4,
      src: volunteersPlanting,
      alt: 'Community volunteers planting trees',
      category: 'Community',
      title: 'Community Development',
      description: 'Building stronger communities through collaboration'
    },
    {
      id: 5,
      src: classroomWindow,
      alt: 'School classroom window',
      category: 'Infrastructure',
      title: 'School Infrastructure',
      description: 'Building and renovating educational facilities'
    },
    {
      id: 6,
      src: familyChildren,
      alt: 'Family with children receiving support',
      category: 'Welfare',
      title: 'Food Security',
      description: 'Ensuring food security for vulnerable families'
    },
    {
      id: 7,
      src: loveHands,
      alt: 'Hands in support gesture',
      category: 'Legal Aid',
      title: 'Legal Support',
      description: 'Providing legal aid for gender-based violence cases'
    },
    {
      id: 8,
      src: kidCarried,
      alt: 'Child being carried for care',
      category: 'Housing',
      title: 'Safe Housing',
      description: 'Building temporary homes for GBV victims'
    },
    {
      id: 9,
      src: uniformChildren,
      alt: 'Children in school uniforms',
      category: 'Youth',
      title: 'Youth Development',
      description: 'Training and mentoring young people'
    },
    {
      id: 10,
      src: vaccine,
      alt: 'Vaccination program',
      category: 'Emergency',
      title: 'Emergency Response',
      description: 'Rapid response to community emergencies'
    }
  ];

  const categories = ['All', 'Education', 'Healthcare', 'Empowerment', 'Community', 'Infrastructure', 'Welfare', 'Legal Aid', 'Housing', 'Youth', 'Emergency'];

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
        <div className="text-center mb-4 md:mb-6 lg:mb-8">
          <div className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-2 md:mb-3 lg:mb-4 shadow-lg">
            <i className="i-fa6-solid-images text-base md:text-lg lg:text-xl text-white"></i>
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 lg:mb-4">
            Our Impact in Pictures
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
            Witness the transformative change we're creating across Kenya through our programs and initiatives.
          </p>
          <div className="w-10 h-0.5 md:w-12 md:h-1 lg:w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-2 md:mt-3 lg:mt-4 rounded-full"></div>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-1 md:gap-2 mb-6 md:mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Photo Collage */}
        <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl overflow-hidden shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]"></div>
          </div>

          {/* Dynamic Photos */}
          {filteredPhotos.slice(0, 6).map((photo, index) => {
            const position = getPhotoPosition(index, filteredPhotos.length);
            const isActive = index === currentPhotoIndex;
            
            return (
              <div
                key={photo.id}
                className={`absolute transition-all duration-1000 ease-in-out cursor-pointer group ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-70 scale-95'
                }`}
                style={{
                  ...position,
                  transform: isActive ? 'scale(1.05)' : 'scale(1)',
                  zIndex: isActive ? 10 : position.zIndex
                }}
                onClick={() => handlePhotoClick(photo)}
              >
                <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-2 left-2">
                    <span className="bg-gradient-to-r from-primary to-secondary text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {photo.category}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-sm font-bold mb-1">{photo.title}</h3>
                    <p className="text-white/90 text-xs line-clamp-2">{photo.description}</p>
                  </div>

                  {/* Click Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <i className="i-fa6-solid-expand text-white text-lg"></i>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Navigation Dots */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {filteredPhotos.slice(0, 6).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhotoIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentPhotoIndex
                    ? 'bg-primary scale-125'
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Indicator */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-gray-700">Live</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="text-2xl font-bold text-primary mb-1">{impactPhotos.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Impact Stories</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="text-2xl font-bold text-secondary mb-1">{categories.length - 1}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Program Areas</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="text-2xl font-bold text-green-500 mb-1">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active Programs</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="text-2xl font-bold text-purple-500 mb-1">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Transparency</div>
          </div>
        </div>
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:text-primary transition-colors duration-300"
            >
              <i className="i-fa6-solid-xmark text-lg"></i>
            </button>

            {/* Modal Content */}
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-2/3">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="w-full h-64 md:h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Details */}
              <div className="md:w-1/3 p-6">
                <div className="mb-4">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedPhoto.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {selectedPhoto.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {selectedPhoto.description}
                </p>
                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300">
                    Learn More
                  </button>
                  <button className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg font-semibold transition-all duration-300">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ImpactGallery;


