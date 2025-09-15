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

const PhotoGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());

  const photos = [
    {
      id: 1,
      src: volunteersPlanting,
      alt: "Community clean-up event",
      category: "events",
      title: "Community Clean-up Day",
      description: "Volunteers working together to clean up our local parks and streets"
    },
    {
      id: 2,
      src: healthCareKid,
      alt: "Medical camp",
      category: "medical",
      title: "Free Health Camp",
      description: "Providing essential healthcare services to underserved communities"
    },
    {
      id: 3,
      src: classroomChildren,
      alt: "Education program",
      category: "education",
      title: "School Supplies Distribution",
      description: "Equipping children with the tools they need for success in education"
    },
    {
      id: 4,
      src: familyChildren,
      alt: "Food distribution",
      category: "food",
      title: "Food Drive Success",
      description: "Ensuring no child goes hungry through our community food programs"
    },
    {
      id: 5,
      src: volunteersPlanting,
      alt: "Volunteer team",
      category: "volunteers",
      title: "Our Amazing Volunteers",
      description: "Dedicated volunteers making a difference every day"
    },
    {
      id: 6,
      src: handsIn,
      alt: "Tree planting",
      category: "environment",
      title: "Environmental Initiative",
      description: "Restoring our environment through community tree planting projects"
    },
    {
      id: 7,
      src: womenEmpowerment,
      alt: "Women empowerment workshop",
      category: "women",
      title: "Women Empowerment Workshop",
      description: "Building skills and confidence in women across our communities"
    },
    {
      id: 8,
      src: classroomWindow,
      alt: "Children's education program",
      category: "education",
      title: "Children's Learning Center",
      description: "Creating safe spaces for children to learn and grow"
    },
    {
      id: 9,
      src: kidCarried,
      alt: "Community health program",
      category: "medical",
      title: "Mobile Health Clinic",
      description: "Bringing healthcare directly to communities in need"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Photos', icon: 'i-fa6-solid-images' },
    { value: 'events', label: 'Events', icon: 'i-fa6-solid-calendar-alt' },
    { value: 'medical', label: 'Medical Camps', icon: 'i-fa6-solid-heartbeat' },
    { value: 'education', label: 'Education', icon: 'i-fa6-solid-graduation-cap' },
    { value: 'food', label: 'Food Distribution', icon: 'i-fa6-solid-utensils' },
    { value: 'volunteers', label: 'Volunteers', icon: 'i-fa6-solid-hands-helping' },
    { value: 'environment', label: 'Environment', icon: 'i-fa6-solid-leaf' },
    { value: 'women', label: 'Women Empowerment', icon: 'i-fa6-solid-venus' }
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? photos
    : photos.filter(photo => photo.category === selectedCategory);

  const handleImageLoad = (photoId) => {
    setLoadedImages(prev => new Set([...prev, photoId]));
  };

  const nextImage = () => {
    const currentIndex = filteredPhotos.findIndex(photo => photo.id === selectedImage?.id);
    const nextIndex = (currentIndex + 1) % filteredPhotos.length;
    setSelectedImage(filteredPhotos[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredPhotos.findIndex(photo => photo.id === selectedImage?.id);
    const prevIndex = currentIndex === 0 ? filteredPhotos.length - 1 : currentIndex - 1;
    setSelectedImage(filteredPhotos[prevIndex]);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;

      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setSelectedImage(null);
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage]);

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(244,196,48,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(42,157,143,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_80%,rgba(138,43,226,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-6 shadow-lg">
            <i className="i-fa6-solid-camera text-2xl text-white"></i>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Impact in Pictures
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Witness the transformative power of our work through these moments captured in our communities
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === category.value
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg transform scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-md hover:shadow-lg'
              }`}
            >
              <i className={`${category.icon} text-lg`}></i>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              onClick={() => setSelectedImage(photo)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                {!loadedImages.has(photo.id) && (
                  <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
                    <i className="i-fa6-solid-image text-3xl text-gray-400"></i>
                  </div>
                )}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ${
                    loadedImages.has(photo.id) ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(photo.id)}
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold mb-2">{photo.title}</h3>
                    <p className="text-sm text-white/90 line-clamp-2">{photo.description}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <i className="i-fa6-solid-eye text-primary"></i>
                      <span className="text-sm">Click to view</span>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold rounded-full shadow-lg">
                    {photo.category.charAt(0).toUpperCase() + photo.category.slice(1)}
                  </span>
                </div>

                {/* Hover Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <i className="i-fa6-solid-expand text-2xl text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Photos Captured</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-secondary mb-2">50+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Events Documented</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-primary mb-2">1000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Lives Touched</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Stories Shared</div>
          </div>
        </div>
      </div>

      {/* Enhanced Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-full w-full">
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
            >
              <i className="i-fa6-solid-xmark text-xl"></i>
            </button>

            {/* Navigation Buttons */}
            {filteredPhotos.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                >
                  <i className="i-fa6-solid-chevron-left text-xl"></i>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                >
                  <i className="i-fa6-solid-chevron-right text-xl"></i>
                </button>
              </>
            )}

            {/* Image */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[70vh] object-contain"
                loading="lazy"
              />

              {/* Image Info */}
              <div className="p-6 bg-white">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                    <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                    <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                      {selectedImage.category.charAt(0).toUpperCase() + selectedImage.category.slice(1)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                      <i className="i-fa6-solid-heart"></i>
                    </button>
                    <button className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                      <i className="i-fa6-solid-share"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Counter */}
            {filteredPhotos.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
                {filteredPhotos.findIndex(photo => photo.id === selectedImage.id) + 1} / {filteredPhotos.length}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;
