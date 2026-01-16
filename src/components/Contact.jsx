import React, { useState, useRef } from "react";
// import ReCAPTCHA from "react-google-recaptcha";
import {
  MapPin, Phone, Mail, Globe, Clock,
  Facebook, Twitter, Instagram, Linkedin,
  Send, CheckCircle
} from "lucide-react";
import { validateForm } from "../utils/validation";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  // const [recaptchaToken, setRecaptchaToken] = useState(null);
  // const recaptchaRef = useRef(null);

  const ENTRY_IDS = {
    name: "entry.937535932",
    email: "entry.1571100196",
    subject: "entry.530967496",
    message: "entry.1563103562"
  };
  const GOOGLE_FORM_ACTION_URL = import.meta.env.VITE_GOOGLE_CONTACT_FORM_URL;
  // const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const validationRules = {
      name: { required: true, minLength: 2 },
      email: { required: true, email: true },
      subject: { required: true, minLength: 5 },
      message: { required: true, minLength: 10 }
    };
    const { isValid, errors: validationErrors } = validateForm(formData, validationRules);
    setErrors(validationErrors);

    if (!isValid) {
      return;
    }

    // // Check reCAPTCHA (only if site key is configured and valid)
    // if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
    //   setErrors({ recaptcha: "Please complete the reCAPTCHA verification." });
    //   return;
    // }

    setIsSubmitting(true);
    setErrors({});

    try {
      const formBody = new URLSearchParams();
      formBody.append(ENTRY_IDS.name, formData.name.trim());
      formBody.append(ENTRY_IDS.email, formData.email.trim());
      formBody.append(ENTRY_IDS.subject, formData.subject.trim());
      formBody.append(ENTRY_IDS.message, formData.message.trim());

      const response = await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        body: formBody
      });

      // Since mode: "no-cors", we can't check response.ok, but assume success
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      // setRecaptchaToken(null);
      // recaptchaRef.current?.reset();
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({ submit: "Failed to send message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  // const onRecaptchaChange = (token) => {
  //   setRecaptchaToken(token);
  //   if (errors.recaptcha) {
  //     setErrors(prev => ({ ...prev, recaptcha: null }));
  //   }
  // };

  return (
    <section id="contact" className="py-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4">
            <Mail className="text-white text-2xl" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 font-heading">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Ready to make a difference? We'd love to hear from you. Send us a message and let's start creating positive change together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center mr-3">
                  <Send className="text-white text-sm" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading">Send us a Message</h3>
              </div>

              {isSubmitted && (
                <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center">
                  <CheckCircle className="text-green-500 mr-2" />
                  <span className="text-green-700 dark:text-green-300 text-sm">Message sent successfully! We'll get back to you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`w-90% px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200 ${errors.name ? 'border-red-500 dark:border-red-400 ring-red-500/50' : 'border border-gray-300 dark:border-gray-600 focus:border-primary'}`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p id="name-error" className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`w-90% px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200 ${errors.email ? 'border-red-500 dark:border-red-400 ring-red-500/50' : 'border border-gray-300 dark:border-gray-600 focus:border-primary'}`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={`w-95% px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200 ${errors.subject ? 'border-red-500 dark:border-red-400 ring-red-500/50' : 'border border-gray-300 dark:border-gray-600 focus:border-primary'}`}
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p id="subject-error" className="text-red-500 text-sm mt-1">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`w-95% px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200 resize-none ${errors.message ? 'border-red-500 dark:border-red-400 ring-red-500/50' : 'border border-gray-300 dark:border-gray-600 focus:border-primary'}`}
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                  {errors.message && (
                    <p id="message-error" className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                {/* {RECAPTCHA_SITE_KEY && (
                  <div>
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={RECAPTCHA_SITE_KEY}
                      onChange={onRecaptchaChange}
                      theme="light"
                    />
                    {errors.recaptcha && <p className="text-red-500 text-sm mt-1">{errors.recaptcha}</p>}
                  </div>
                )} */}

                {errors.submit && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-red-700 dark:text-red-300 text-sm">{errors.submit}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-describedby="submit-button-description"
                  className="w-full bg-gradient-to-r from-primary to-primary/90 text-white py-3 px-6 rounded-lg font-semibold hover:from-primary/90 hover:to-primary transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={18} />
                      Send Message
                    </>
                  )}
                </button>
                <p id="submit-button-description" className="sr-only">Submit the contact form to send a message</p>
              </form>
            </div>

            {/* Map Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 mt-6">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center mr-3">
                  <MapPin className="text-white text-sm" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading">Our Location</h3>
              </div>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8097464321663!2d34.64593957411717!3d0.11878199988005265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1780052e99ad68f1%3A0x2b2f8e58cb73fbda!2sIlungu%20Shopping%20centre!5e0!3m2!1sen!2ske!4v1761993129836!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mary Nyangweso Foundation Location"
                  sandbox="allow-scripts allow-same-origin allow-presentation"
                ></iframe>
              </div>
              
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-heading">Contact Information</h3>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="text-white text-sm" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Address</h4>
                    <a href="https://maps.google.com/?q=Ilungu+Shopping+Centre+Ebukwelo+Vihiga+County+Kenya" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 dark:text-blue-400 leading-relaxed hover:text-blue-700 dark:hover:text-blue-300 transition-colors no-underline hover:underline cursor-pointer">
                      <p className="mb-1">P.O. BOX 189-50406, Kenya</p>
                      <p>Ilungu Shopping Centre, Ebukwelo, Vihiga County, Kenya<br />Along Stendikisa–Khumusalaba Road</p>
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-secondary/5 to-secondary/10 dark:from-secondary/10 dark:to-secondary/5 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="text-white text-sm" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h4>
                    <a href="tel:+254722383923" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors no-underline hover:underline cursor-pointer">
                      +254 722 383923
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="text-white text-sm" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h4>
                    <a href="mailto:marynyangwesofoundation@gmail.com" className="text-sm text-blue-600 dark:text-blue-400 break-words hover:text-blue-700 dark:hover:text-blue-300 transition-colors no-underline hover:underline cursor-pointer">
                      marynyangwesofoundation@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-secondary/5 to-secondary/10 dark:from-secondary/10 dark:to-secondary/5 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Globe className="text-white text-sm" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Website</h4>
                    <a href="https://www.nyangwesofoundation.org" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors no-underline hover:underline cursor-pointer">
                      www.nyangwesofoundation.org
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center mr-3">
                  <Clock className="text-white text-sm" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Office Hours</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 dark:text-gray-300">Monday - Thursday:</span>
                  <span className="font-medium text-gray-900 dark:text-white">08:30 AM - 12:30 PM & 2:00 PM - 5:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 dark:text-gray-300">Friday:</span>
                  <span className="font-medium text-gray-900 dark:text-white">08:30 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 dark:text-gray-300">Saturday:</span>
                  <span className="font-medium text-gray-900 dark:text-white">Closed</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 dark:text-gray-300">Sunday:</span>
                  <span className="font-medium text-gray-900 dark:text-white">Closed</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-800 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-8 text-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 inline-block">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-primary">Emergency Contact:</span> For urgent matters, call us directly at{' '}
              <a href="tel:+254722383923" className="font-semibold text-primary hover:underline">
                +254 722 383923
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
