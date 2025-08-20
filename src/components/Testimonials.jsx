import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: "The Mary Nyangweso Foundation has transformed my daughter's life through their education program. She now dreams of becoming a doctor and helping her community.",
      author: "Grace Wanjiku",
      role: "Single Mother & Beneficiary",
      location: "Nairobi, Kenya",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5
    },
    {
      id: 2,
      quote: "Their healthcare initiatives have saved countless lives in our village. The mobile clinics bring essential medical care to those who need it most.",
      author: "Dr. James Kiprop",
      role: "Local Health Worker",
      location: "Eldoret, Kenya",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5
    },
    {
      id: 3,
      quote: "As a donor, I'm impressed by their transparency and the tangible impact of every shilling contributed. They truly make a difference.",
      author: "Sarah Johnson",
      role: "International Donor",
      location: "London, UK",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5
    },
    {
      id: 4,
      quote: "Volunteering with this foundation has been the most rewarding experience of my life. The team's dedication and the children's smiles make it all worthwhile.",
      author: "Michael Oduya",
      role: "Youth Volunteer",
      location: "Kisumu, Kenya",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-2 lg:py-3 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,196,48,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(42,157,143,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-1">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full mb-1 shadow-lg">
            <i className="i-fa6-solid-quote-left text-lg text-white"></i>
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">
            Voices of Impact
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Hear from people whose lives have been transformed by our work.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-3xl mx-auto mb-1">
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-1 lg:p-2 border border-gray-100 dark:border-gray-700">


            {/* Testimonial Content */}
            <div className="text-centre">
              <blockquote className="text-base lg:text-lg text-gray-700 dark:text-gray-300 mb-1 leading-relaxed italic">
                "{testimonials[activeIndex].quote}"
              </blockquote>

              {/* Rating */}
              <div className="flex justify-center mb-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <i key={i} className="i-fa6-solid-star text-yellow-400 text-xs"></i>
                ))}
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1">
                <img
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].author}
                  className="w-10 h-10 rounded-full object-cover border-2 border-primary shadow-lg"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                    {testimonials[activeIndex].author}
                  </h4>
                  <p className="text-primary font-medium text-xs">{testimonials[activeIndex].role}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400">{testimonials[activeIndex].location}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mb-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-primary scale-125'
                  : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Testimonials;
