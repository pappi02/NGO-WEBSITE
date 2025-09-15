import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubscribed(true);
      setEmail("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,196,48,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(42,157,143,0.1),transparent_50%)]"></div>
      </div>

      {/* Top Decorative Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Mary Nyangweso Foundation
            </h3>
            <div className="w-14 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering vulnerable children and women in Kenya through education, healthcare, and economic opportunities.
            </p>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <i className="i-fa6-solid-shield-alt text-primary"></i>
                <span>Registered Charity No. KEN-2024-001</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <i className="i-fa6-solid-map-marker-alt text-secondary"></i>
                <span>Ilungu Shopping Centre, Emuhaya, Kenya</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-6 h-0.5 bg-primary"></div>
            </h4>
            <nav className="space-y-2">
              {[
                { to: "/", label: "Home", icon: "i-fa6-solid-house" },
                { to: "/about", label: "About Us", icon: "i-fa6-solid-circle-info" },
                { to: "/projects", label: "Projects", icon: "i-fa6-solid-briefcase" },
                { to: "/contact", label: "Contact", icon: "i-fa6-solid-envelope" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group flex items-center space-x-2 text-gray-300 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm"
                >
                  <i className={`${link.icon} opacity-70 group-hover:opacity-100`}></i>
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Get Involved */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider relative">
              Get Involved
              <div className="absolute -bottom-2 left-0 w-6 h-0.5 bg-secondary"></div>
            </h4>
            <nav className="space-y-2">
              {[
                { to: "/get-involved", label: "Volunteer", icon: "i-fa6-solid-hands-helping" },
                { to: "/donate", label: "Donate", icon: "i-fa6-solid-heart" },
                { to: "/events", label: "Events", icon: "i-fa6-solid-calendar-alt" },
                { to: "/blog", label: "Blog", icon: "i-fa6-solid-blog" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group flex items-center space-x-2 text-gray-300 hover:text-secondary transition-all duration-300 hover:translate-x-1 text-sm"
                >
                  <i className={`${link.icon} opacity-70 group-hover:opacity-100`}></i>
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider relative">
              Stay Connected
              <div className="absolute -bottom-2 left-0 w-6 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
            </h4>

            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-all duration-300 disabled:opacity-50"
                >
                  {isLoading ? "..." : "Subscribe"}
                </button>
              </form>
            ) : (
              <p className="text-green-400 text-sm">✅ Subscribed! Thank you!</p>
            )}
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}

            {/* Social Links */}
            <div className="flex gap-3 mt-3">
              {[
                { href: "#", icon: "i-fa6-brands-facebook", color: "hover:text-blue-400" },
                { href: "#", icon: "i-fa6-brands-twitter", color: "hover:text-sky-400" },
                { href: "#", icon: "i-fa6-brands-instagram", color: "hover:text-pink-400" },
                { href: "#", icon: "i-fa6-brands-linkedin", color: "hover:text-blue-500" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className={`p-2 bg-gray-800/40 rounded-lg border border-gray-700 hover:border-gray-600 transition ${s.color}`}
                >
                  <i className={`${s.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-10 pt-6 border-t border-gray-700/40 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-xs">
          <p>&copy; {new Date().getFullYear()} Mary Nyangweso Foundation. All rights reserved.</p>
          <nav className="flex gap-4">
            {[
              { to: "/privacy-policy", label: "Privacy Policy" },
              { to: "/terms-of-service", label: "Terms of Service" },
              { to: "/cookie-policy", label: "Cookie Policy" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
