import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ Friendly avatars for male/female
  const femaleAvatar =
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace&backgroundColor=b6e3f4&top[]=longHairStraight&top[]=longHairCurly&mouth[]=smile&eyes[]=happy";
  const maleAvatar =
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Victor&backgroundColor=d1d4f9&top[]=shortHairShortFlat&top[]=shortHairShortRound&mouth[]=smile&eyes[]=happy";

  const testimonials = [
    {
      id: 1,
      quote:
        "Before the foundation came, our school had no desks and many children stayed home. Today, my two sons attend class every day and even get books to take home. I believe they will have a brighter future.",
      author: "Pamela Akinyi",
      role: "Mother & Farmer",
      location: "Bondo, Siaya County",
      avatar: femaleAvatar,
      rating: 5,
    },
    {
      id: 2,
      quote:
        "The mobile clinic organized by Mary Nyangweso Foundation helped diagnose malaria cases early in our village. We now have fewer children missing school because they are sick.",
      author: "Dr. Brian Were",
      role: "Community Health Volunteer",
      location: "Chavakali, Vihiga County",
      avatar: maleAvatar,
      rating: 5,
    },
    {
      id: 3,
      quote:
        "Through their women's empowerment training, I learned how to make liquid soap and started selling in the market. The extra income pays my children’s school fees.",
      author: "Rose Nabwire",
      role: "Women Group Member",
      location: "Kakamega, Kenya",
      avatar: femaleAvatar,
      rating: 5,
    },
    {
      id: 4,
      quote:
        "Volunteering with this foundation opened my eyes. We organized a clean-up at River Nyando and taught young people about waste management. The teamwork was inspiring!",
      author: "Victor Omondi",
      role: "Youth Volunteer",
      location: "Ahero, Kisumu County",
      avatar: maleAvatar,
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToTestimonial = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-10 lg:py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.15),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 shadow-lg">
            <i className="i-fa6-solid-quote-left text-xl text-white"></i>
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Voices of Impact
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Stories from families, health workers, and volunteers across Western
            and Nyanza counties whose lives have been touched by our programs.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-100 dark:border-gray-700">
            <blockquote className="text-lg lg:text-xl text-gray-700 dark:text-gray-300 mb-4 leading-relaxed italic text-center">
              "{testimonials[activeIndex].quote}"
            </blockquote>

            {/* Rating */}
            <div className="flex justify-center mb-3">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <i
                  key={i}
                  className="i-fa6-solid-star text-yellow-400 text-sm mx-0.5"
                ></i>
              ))}
            </div>

            {/* Author Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <img
                src={testimonials[activeIndex].avatar}
                alt={`${testimonials[activeIndex].author} avatar`}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary shadow-md bg-white"
              />
              <div className="text-center sm:text-left">
                <h4 className="text-base font-bold text-gray-900 dark:text-white">
                  {testimonials[activeIndex].author}
                </h4>
                <p className="text-primary font-medium text-sm">
                  {testimonials[activeIndex].role}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {testimonials[activeIndex].location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "bg-primary scale-125"
                  : "bg-gray-300 dark:bg-gray-600 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
