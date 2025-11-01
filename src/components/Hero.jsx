import React, { useState, useEffect, useRef, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import {
  Home,
  Info,
  FolderOpen,
  BarChart3,
  Users,
  BookOpen,
  Heart,
  X,
  Mail,
  HelpCircle,
  GraduationCap,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden"
    >
      {/* Navbar (unchanged but kept for continuity) */}
      {/* --- Your Navbar Code Here (unchanged) --- */}

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-center">
          {/* Founder Image */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src="/images/founder1.jpeg"
              alt="Founder of Mary Nyangweso Foundation"
              className="max-w-full h-96 object-cover rounded-2xl shadow-2xl border border-gray-200"
            />
            <p className="mt-4 text-gray-700 font-medium text-center md:text-left">
              Director – Prof. Mary Nyangweso, Peel Distinguished Chair in Religious Studies
            </p>
          </div>

          {/* Info + Stats + CTAs */}
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800"
            >
              Mary Nyangweso Foundation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-4 text-lg text-gray-600 max-w-xl"
            >
              Empowering children, women, and communities through education,
              healthcare, and sustainable development initiatives across Kenya.
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {[
                { value: "310", label: "Children Educated", icon: GraduationCap, color: "text-blue-600" },
                { value: "137", label: "Families Supported", icon: Users, color: "text-green-600" },
                { value: "34", label: "Villages Reached", icon: MapPin, color: "text-purple-600" },
                { value: "15", label: "Projects Completed", icon: CheckCircle, color: "text-orange-600" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/80 rounded-xl p-4 shadow-lg text-center"
                >
                  <stat.icon className={`mx-auto mb-2 ${stat.color}`} size={28} />
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/donate"
                className="bg-gradient-to-r from-primary to-primary/90 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition-all hover:scale-105"
              >
                ❤️ Donate Now
              </Link>
              <Link
                to="/get-involved"
                className="border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all hover:scale-105"
              >
                🤝 Get Involved
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
