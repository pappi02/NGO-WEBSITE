import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataService from '../services/DataService';
import LoadingSpinner from './LoadingSpinner';

const EventCalendar = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [registrationEvent, setRegistrationEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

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
  }, []);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showRegistrationModal) {
        closeModal();
      }
    };

    if (showRegistrationModal) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [showRegistrationModal]);

  const handleRegister = (event) => {
    setRegistrationEvent(event);
    setShowRegistrationModal(true);
    setFormData({ name: '', email: '', phone: '', specialRequests: '' });
    setFormErrors({});
    setRegistrationSuccess(false);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    return errors;
  };


  const handleFormSubmit = async (e) => {
  e.preventDefault();

  const errors = validateForm();
  setFormErrors(errors);

  if (Object.keys(errors).length === 0) {
    setIsSubmitting(true);

    try {
      const googleFormURL =
        "https://docs.google.com/forms/d/e/1FAIpQLSe4OjLsZbvBT5o4kz7d2QnPO0vL-OD44F_SqQPJF22b2sRCjg/formResponse";

      // ✅ Build payload exactly how Google expects
      const payload = new URLSearchParams({
        "entry.1078163214": formData.name,
        "entry.1705471211": formData.email,
        "entry.633428057": formData.phone || "",
        "entry.1676707648": registrationEvent.title,
        "entry.723047649": String(registrationEvent.id),
        "entry.78847850": new Date(registrationEvent.date)
          .toISOString()
          .split("T")[0], // yyyy-mm-dd
        "entry.1182342140": formData.specialRequests || "",
        "entry.963159245": new Date().toLocaleString(), // timestamp
      });

      console.log("📤 Sending data to Google Forms:", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        title: registrationEvent.title,
        id: registrationEvent.id,
        date: new Date(registrationEvent.date).toISOString().split("T")[0],
        notes: formData.specialRequests,
        submittedAt: new Date().toLocaleString(),
      });

      console.log("🔎 Final Payload:", payload.toString());

      // ✅ Submit to Google Forms
      await fetch(googleFormURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
      });

      console.log("✅ Registration submitted to Google Forms");

      // ✅ Local backup for offline tracking
      const registrations = JSON.parse(
        localStorage.getItem("eventRegistrations") || "[]"
      );
      registrations.push({
        eventId: registrationEvent.id,
        eventTitle: registrationEvent.title,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        specialRequests: formData.specialRequests,
        registeredAt: new Date().toISOString(),
      });
      localStorage.setItem("eventRegistrations", JSON.stringify(registrations));

      setRegistrationSuccess(true);

      // ✅ Auto close after 3s
      setTimeout(() => {
        setShowRegistrationModal(false);
        setRegistrationEvent(null);
      }, 3000);
    } catch (error) {
      console.error("❌ Registration failed:", error);
      setFormErrors({
        submit: "Registration failed. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
};


  const closeModal = () => {
    setShowRegistrationModal(false);
    setRegistrationEvent(null);
    setFormData({ name: '', email: '', phone: '', specialRequests: '' });
    setFormErrors({});
    setRegistrationSuccess(false);
  };

  const getEventTypeColor = (type) => {
    const colors = {
      'volunteer': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200',
      'fundraiser': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-200',
      'education': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200',
      'workshop': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200',
      'conference': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 border-indigo-200'
    };
    return type && colors[type.toLowerCase()] ? colors[type.toLowerCase()] : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-200';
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

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    return event.category?.toLowerCase() === filter.toLowerCase();
  });

  const categories = ['all', ...new Set(events.map(event => event.category).filter(Boolean))];

  if (loading) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-6 shadow-lg">
              <i className="i-fa6-solid-calendar-alt text-2xl text-white"></i>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Join us in making a difference through our community events
            </p>
          </div>
          <div className="flex justify-center">
            <LoadingSpinner />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <i className="i-fa6-solid-exclamation-triangle text-2xl text-red-600"></i>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Events Unavailable</h2>
            <p className="text-xl text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,196,48,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(42,157,143,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-6 shadow-lg">
            <i className="i-fa6-solid-calendar-alt text-2xl text-white"></i>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Join us in making a difference through our community events and initiatives
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === category
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg transform scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-md hover:shadow-lg'
              }`}
            >
              {category === 'all' ? 'All Events' : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop"}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getEventTypeColor(event.category)} shadow-lg`}>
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
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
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

                {/* Register Button */}
                <button
                  onClick={() => handleRegister(event)}
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span>Register Now</span>
                  <i className="i-fa6-solid-arrow-right"></i>
                </button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mb-6">
              <i className="i-fa6-solid-calendar-xmark text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Events Found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Check back later for upcoming events in this category.</p>
            <button
              onClick={() => setFilter('all')}
              className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              View All Events
            </button>
          </div>
        )}

        {/* View All Events Button */}
        {filteredEvents.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 text-primary border-2 border-primary px-8 py-4 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>View All Events</span>
              <i className="i-fa6-solid-arrow-right"></i>
            </Link>
          </div>
        )}

        {/* Registration Modal */}
        {showRegistrationModal && registrationEvent && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-all duration-200 hover:scale-110"
                  title="Close registration form"
                >
                  <i className="i-fa6-solid-xmark text-lg"></i>
                </button>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-4">
                    <i className="i-fa6-solid-calendar-check text-white text-lg"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Register for Event
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {registrationEvent.title}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {registrationSuccess ? (
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <i className="i-fa6-solid-check text-green-600 text-2xl"></i>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Registration Successful!
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                      Thank you for registering! Your information has been submitted to our event registration system.
                    </p>
                    <button
                      onClick={closeModal}
                      className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-95% px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                          formErrors.name
                            ? 'border-red-300 focus:ring-red-500'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="Enter your full name"
                        disabled={isSubmitting}
                      />
                      {formErrors.name && (
                        <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-95% px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                          formErrors.email
                            ? 'border-red-300 focus:ring-red-500'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="Enter your email address"
                        disabled={isSubmitting}
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-95% px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Enter your phone number (optional)"
                        disabled={isSubmitting}
                      />
                    </div>

                    {/* Special Requests Field */}
                    <div>
                      <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Special Requests or Notes
                      </label>
                      <textarea
                        id="specialRequests"
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        className="w-95% px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                        placeholder="Any special requirements or notes (optional)"
                        rows="3"
                        disabled={isSubmitting}
                      />
                    </div>

                    {/* Event Details */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Event Details
                      </h4>
                      <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <i className="i-fa6-solid-calendar mr-2 text-primary"></i>
                          <span>{new Date(registrationEvent.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center">
                          <i className="i-fa6-solid-clock mr-2 text-primary"></i>
                          <span>{registrationEvent.time}</span>
                        </div>
                        <div className="flex items-center">
                          <i className="i-fa6-solid-map-marker-alt mr-2 text-primary"></i>
                          <span>{registrationEvent.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Submit Error */}
                    {formErrors.submit && (
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                        <p className="text-sm text-red-600 dark:text-red-400">{formErrors.submit}</p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Registering...</span>
                        </>
                      ) : (
                        <>
                          <span>Complete Registration</span>
                          <i className="i-fa6-solid-arrow-right"></i>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventCalendar;
