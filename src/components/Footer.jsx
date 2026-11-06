import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { SignOff } from "./SignOff";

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
    <footer className="relative bg-orange-400 text-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,196,48,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(42,157,143,0.1),transparent_50%)]"></div>
      </div>

      {/* Top Decorative Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-4 sm:py-4 lg:py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-4">
            <img src="/images/logo.png" alt="Mary Nyangweso Foundation Logo" className="h-24 w-auto" />
            <div className="w-14 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
            <p className="text-gray-700 text-sm leading-relaxed">
              Empowering vulnerable children and women in Kenya through education, healthcare, and economic opportunities.
            </p>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <i className="i-fa6-solid-shield-alt text-primary"></i>
                <span>Registered Charity No. KEN-2024-001</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <i className="i-fa6-solid-map-marker-alt text-secondary"></i>
                <span>P.O. BOX 189-50406, Kenya</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <i className="i-fa6-solid-map-marker-alt text-secondary"></i>
                <span>Ilungu Shopping Centre, Ebukwelo, Vihiga County, Kenya Along Stendikisa–Khumusalaba Road</span>
              </div>
              <a href="tel:+254722383923" className="flex items-center space-x-2 text-xs text-gray-600 hover:text-primary transition-colors duration-300">
                <i className="i-fa6-solid-phone text-primary"></i>
                <span>+254 722 383923</span>
              </a>
              <a href="mailto:marynyangwesofoundation@gmail.com" className="flex items-center space-x-2 text-xs text-gray-600 hover:text-primary transition-colors duration-300">
                <i className="i-fa6-solid-envelope text-secondary"></i>
                <span>marynyangwesofoundation@gmail.com</span>
              </a>
              <a href="https://www.nyangwesofoundation.org" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-xs text-gray-600 hover:text-primary transition-colors duration-300">
                <i className="i-fa6-solid-globe text-primary"></i>
                <span>www.nyangwesofoundation.org</span>
              </a>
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
                  className="group flex items-center space-x-2 text-gray-700 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm"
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
                  className="group flex items-center space-x-2 text-gray-700 hover:text-secondary transition-all duration-300 hover:translate-x-1 text-sm"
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
            <div className="flex gap-2 mt-3">
              {[
                { href: "#", Icon: Facebook, label: "Facebook", bg: "from-blue-600 to-blue-700" },
                { href: "#", Icon: Twitter, label: "Twitter", bg: "from-sky-500 to-sky-600" },
                { href: "#", Icon: Instagram, label: "Instagram", bg: "from-pink-500 to-pink-600" },
                { href: "#", Icon: Linkedin, label: "LinkedIn", bg: "from-blue-700 to-blue-800" },
                { href: "https://wa.me/254722383923", Icon: MessageCircle, label: "WhatsApp", bg: "from-green-500 to-green-600" },
              ].map(({ href, Icon, label, bg }, i) => (
                <a
                  key={i}
                  href={href}
                  className={`w-10 h-10 bg-gradient-to-br ${bg} rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200`}
                  target={href.startsWith("http") ? "_blank" : "_self"}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-10 pt-6 border-t border-gray-300/40 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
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
          <SignOff tone="light" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
