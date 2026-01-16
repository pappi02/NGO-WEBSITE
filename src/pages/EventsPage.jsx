import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataService from '../services/DataService';
import LoadingSpinner from '../components/LoadingSpinner';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const dataService = new DataService();
        const eventsData = await dataService.getEvents();
        setEvents(eventsData);
      } catch (err) {
        console.error('Error loading events:', err);
        setError('Failed to load events. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadEvents();

    // Listen for data updates from admin dashboard
    const handleDataUpdate = (event) => {
      if (event.detail.dataType === 'events') {
        loadEvents();
      }
    };

    window.addEventListener('dataUpdate', handleDataUpdate);

    return () => {
      window.removeEventListener('dataUpdate', handleDataUpdate);
    };
  }, []);

  const getEventTypeColor = (type) => {
    const colors = {
      'volunteer': 'from-green-500 to-green-600',
      'fundraiser': 'from-purple-500 to-purple-600',
      'education': 'from-blue-500 to-blue-600',
      'workshop': 'from-yellow-500 to-yellow-600',
      'conference': 'from-indigo-500 to-indigo-600'
    };
    return type && colors[type.toLowerCase()] ? colors[type.toLowerCase()] : 'from-gray-500 to-gray-600';
  };

  const getEventIcon = (type) => {
    const icons = {
      'volunteer': 'i-fa6-solid-hands-helping',
      'fundraiser': 'i-fa6-solid-heart',
      'education': 'i-fa6-solid-graduation-cap',
      'workshop': 'i-fa6-solid-tools',
      'conference': 'i-fa6-solid-users'
    };
    return type && icons[type.toLowerCase()] ? icons[type.toLowerCase()] : 'i-fa6-solid-calendar-alt';
  };

  const filteredAndSortedEvents = events
    .filter(event => {
      const matchesFilter = filter === 'all' || event.category?.toLowerCase() === filter.toLowerCase();
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date) - new Date(b.date);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'location':
          return a.location.localeCompare(b.location);
        default:
          return 0;
      }
    });

  const categories = ['all', ...new Set(events.map(event => event.category).filter(Boolean))];

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const closeEventModal = () => {
    setShowEventModal(false);
    setSelectedEvent(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading events...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <i className="i-fa6-solid-exclamation-triangle text-2xl text-red-600"></i>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Events Unavailable</h2>
            <p className="text-xl text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-white to-secondary/10 dark:from-primary/20 dark:via-gray-900 dark:to-secondary/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              All Events
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Discover all our upcoming events, workshops, and community initiatives. 
              Join us in making a difference across Kenya.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <i className="i-fa6-solid-calendar-alt text-primary"></i>
                <span>{events.length} Total Events</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="i-fa6-solid-users text-secondary"></i>
                <span>Open to All</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="i-fa6-solid-map-marker-alt text-green-500"></i>
                <span>Multiple Locations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="i-fa6-solid-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {/* Category Filter */}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
                <option value="location">Sort by Location</option>
              </select>

              {/* View Mode */}
              <div className="flex border border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-3 transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-primary text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <i className="i-fa6-solid-th-large"></i>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-3 transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <i className="i-fa6-solid-list"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {filteredAndSortedEvents.length} Event{filteredAndSortedEvents.length !== 1 ? 's' : ''} Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {filter !== 'all' && `Filtered by: ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}
              {searchTerm && ` • Searching for: "${searchTerm}"`}
            </p>
          </div>

          {/* Events Grid/List */}
          {filteredAndSortedEvents.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mb-6">
                <i className="i-fa6-solid-calendar-xmark text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Events Found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {searchTerm || filter !== 'all' 
                  ? 'Try adjusting your search criteria or filters.'
                  : 'Check back later for upcoming events.'
                }
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                }}
                className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
              : 'space-y-6'
            }>
              {filteredAndSortedEvents.map((event) => (
                <div
                  key={event.id}
                  className={`group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 overflow-hidden cursor-pointer ${
                    viewMode === 'list' ? 'flex' : ''
                  }`}
                  onClick={() => handleEventClick(event)}
                >
                  {/* Event Image */}
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-1/3 h-48' : 'h-48'}`}>
                    <img
                      src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop"}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getEventTypeColor(event.category)} text-white shadow-lg`}>
                        <i className={`${getEventIcon(event.category)} mr-1`}></i>
                        {event.category ? event.category.charAt(0).toUpperCase() + event.category.slice(1) : 'Event'}
                      </span>
                    </div>

                    {/* Date Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">
                          {new Date(event.date).getDate()}
                        </div>
                        <div className="text-xs text-gray-600 uppercase">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Event Content */}
                  <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <i className="i-fa6-solid-clock mr-2 text-primary"></i>
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <i className="i-fa6-solid-map-marker-alt mr-2 text-secondary"></i>
                        <span>{event.location}</span>
                      </div>
                    </div>

                    {/* Registration Progress */}
                    {event.spots && (
                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600 dark:text-gray-400">Registration Progress</span>
                          <span className="text-gray-900 dark:text-white font-medium">
                            {event.registered || 0}/{event.spots}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${Math.min(((event.registered || 0) / event.spots) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Action Button */}
                    <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                      <span>View Details</span>
                      <i className="i-fa6-solid-arrow-right"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Detail Modal */}
      {showEventModal && selectedEvent && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeEventModal();
            }
          }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={closeEventModal}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-all duration-200 hover:scale-110"
                title="Close event details"
              >
                <i className="i-fa6-solid-xmark text-lg"></i>
              </button>
              
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className={`${getEventIcon(selectedEvent.category)} text-white text-2xl`}></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {selectedEvent.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getEventTypeColor(selectedEvent.category)} text-white`}>
                      {selectedEvent.category ? selectedEvent.category.charAt(0).toUpperCase() + selectedEvent.category.slice(1) : 'Event'}
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="i-fa6-solid-calendar"></i>
                      {new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Event Details */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Event Details</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <i className="i-fa6-solid-clock text-primary mt-1"></i>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">Time</div>
                        <div className="text-gray-600 dark:text-gray-400">{selectedEvent.time}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="i-fa6-solid-map-marker-alt text-secondary mt-1"></i>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">Location</div>
                        <div className="text-gray-600 dark:text-gray-400">{selectedEvent.location}</div>
                      </div>
                    </div>
                    {selectedEvent.spots && (
                      <div className="flex items-start gap-3">
                        <i className="i-fa6-solid-users text-green-500 mt-1"></i>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">Available Spots</div>
                          <div className="text-gray-600 dark:text-gray-400">
                            {selectedEvent.spots - (selectedEvent.registered || 0)} of {selectedEvent.spots} spots remaining
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Event Image */}
                <div>
                  <img
                    src={selectedEvent.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"}
                    alt={selectedEvent.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About This Event</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {selectedEvent.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  <span className="flex items-center justify-center gap-2">
                    <i className="i-fa6-solid-calendar-check"></i>
                    Register Now
                  </span>
                </Link>
                <button
                  onClick={closeEventModal}
                  className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;


