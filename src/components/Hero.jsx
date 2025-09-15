import React, { useState, useEffect, useRef, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from '../context/ThemeContext';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const heroSlides = [
    {
      background:
        "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
      title: "Mary Nyangweso Foundation",
      subtitle:
        "Empowering vulnerable children and women in Kenya through education, healthcare, and economic opportunities.",
      cta: "Transform Lives Today",
      icon: "i-fa6-solid-heart"
    },
    {
      background:
        "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
      title: "Education Changes Lives",
      subtitle:
        "Providing quality education from primary to technical levels, ensuring every child has access to learning opportunities.",
      cta: "Support Education",
      icon: "i-fa6-solid-graduation-cap"
    },
    {
      background:
        "url('https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
      title: "Healthcare for All",
      subtitle:
        "Delivering integrated healthcare services and building health facilities to treat vulnerable populations with dignity.",
      cta: "Improve Healthcare",
      icon: "i-fa6-solid-stethoscope"
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative h-[40vh] sm:h-[50vh] lg:h-[75vh] flex flex-col justify-center items-center bg-black overflow-hidden"
    >
      {/* Integrated Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-30 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Link to="/" className="text-xl font-bold text-white hover:text-primary transition-colors duration-300">
                  Mary Nyangweso Foundation
                </Link>
              </div>
            </div>

            <div className="hidden md:flex items-center">
              <div className="ml-10 flex items-baseline space-x-6">
                <Link to="/" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Home</Link>
                <Link to="/about" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">About</Link>
                <Link to="/projects" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Projects</Link>
                <Link to="/impact" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Impact</Link>
                <Link to="/get-involved" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Get Involved</Link>
                <Link to="/contact" className="text-white/90 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Contact</Link>
                <Link to="/blog" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-all duration-300">Blog</Link>
              </div>
              <button
                onClick={toggleTheme}
                className="ml-4 p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 focus:outline-none transition-all duration-300"
              >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              </button>
            </div>

            <div className="flex md:hidden items-center">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 focus:outline-none transition-all duration-300"
              >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="ml-2 inline-flex items-center justify-center p-2 rounded-md text-white/90 hover:text-white hover:bg-white/10 focus:outline-none transition-all duration-300"
              >
                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="max-w-7xl px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">Home</Link>
              <Link to="/about" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">About</Link>
              <Link to="/projects" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">Projects</Link>
              <Link to="/impact" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">Impact</Link>
              <Link to="/get-involved" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">Get Involved</Link>
              <Link to="/contact" className="text-white/90 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">Contact</Link>
              <Link to="/donate" className="bg-primary text-white block px-3 py-2 rounded-md text-base font-medium mt-2 hover:bg-primary/80 transition-all duration-300">Donate</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Background Slides with Parallax */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
          style={{
            backgroundImage: slide.background,
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        />
      ))}

      {/* Animated Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto text-center px-4">
        {/* ust Indicators with Animation */}
  {/*      <div className={`mb-3 flex flex-wrap mt-10 justify-center gap-3 text-xs sm:text-sm transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          {[
            { icon: "i-fa6-solid-shield-alt", text: "Registered NGO" },
            { icon: "i-fa6-solid-award", text: "Transparent Operations" },
            { icon: "i-fa6-solid-heart", text: "10,000+ Lives Impacted" },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-gray-100 hover:bg-white/20 transition-all duration-300 hover:scale-105`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <i className={`${item.icon} text-primary animate-pulse`}></i>
              <span>{item.text}</span>
            </div>
          ))}
        </div> 
        
        */}

        {/* Main Title with Animation */}
        <h1 className={`text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-xl mb-3 sm:mb-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {heroSlides[currentSlide].title}
        </h1>
        <p className={`text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto mb-4 sm:mb-6 leading-relaxed transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          {heroSlides[currentSlide].subtitle}
        </p>

        {/* CTA Buttons with Enhanced Animation */}
        <div className={`flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <Link
            to="/donate"
            className="group bg-gradient-to-r from-primary to-primary/90 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/25"
          >
            <span className="flex items-center gap-2">
              <i className="i-fa6-solid-heart group-hover:animate-bounce"></i>
              <span>{heroSlides[currentSlide].cta}</span>
            </span>
          </Link>
          <Link
            to="/get-involved"
            className="group border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span className="flex items-center gap-2">
              <i className={`${heroSlides[currentSlide].icon} group-hover:animate-pulse`}></i>
              <span>Get Involved</span>
            </span>
          </Link>
        </div>

        {/* Quick Stats with Animation */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 max-w-2xl mx-auto transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          {[
            { value: "2,847", label: "Children Educated", color: "text-primary", icon: "i-fa6-solid-graduation-cap" },
            { value: "1,234", label: "Families Supported", color: "text-secondary", icon: "i-fa6-solid-users" },
            { value: "12", label: "Villages Reached", color: "text-green-400", icon: "i-fa6-solid-map-marker-alt" },
            { value: "28", label: "Projects Completed", color: "text-purple-400", icon: "i-fa6-solid-check-circle" },
          ].map((stat, i) => (
            <div
              key={i}
              className="group text-center p-2 sm:p-3 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ animationDelay: `${0.8 + i * 0.1}s` }}
            >
              <i className={`${stat.icon} text-sm sm:text-lg ${stat.color} mb-1 group-hover:animate-bounce`}></i>
              <div className={`text-lg sm:text-xl md:text-2xl font-bold ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-200 group-hover:text-white transition-colors duration-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      
    </section>
  );
};

export default Hero;
