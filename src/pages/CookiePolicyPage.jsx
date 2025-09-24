import React from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';

const CookiePolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroBanner
        title="Cookie Policy"
        subtitle="Learn about how we use cookies to improve your experience on our website."
        backgroundImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3"
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. What Are Cookies</h2>
            <p className="text-gray-700 mb-4">
              Cookies are small text files that are stored on your computer or mobile device when you visit our website. They help us provide you with a better browsing experience by remembering your preferences and understanding how you use our site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Types of Cookies We Use</h2>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">Essential Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">Analytics Cookies</h3>
            <p className="text-gray-700 mb-4">
              We use analytics cookies to understand how visitors interact with our website. This helps us improve our content and user experience.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">Functional Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies remember your preferences and settings, such as language or location, to provide a more personalized experience.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">Marketing Cookies</h3>
            <p className="text-gray-700 mb-4">
              We may use marketing cookies to deliver relevant advertisements and track the effectiveness of our marketing campaigns.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Cookies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies for the following purposes:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>To ensure the security and proper functioning of our website</li>
              <li>To analyze website traffic and user behavior</li>
              <li>To remember your preferences and settings</li>
              <li>To provide personalized content and recommendations</li>
              <li>To measure the effectiveness of our marketing efforts</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Cookies</h2>
            <p className="text-gray-700 mb-4">
              Some cookies may be set by third-party services that appear on our pages. We have no control over these cookies, and they are subject to the respective third party's privacy policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Managing Cookies</h2>
            <p className="text-gray-700 mb-4">
              You can control and manage cookies in various ways:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Most web browsers allow you to control cookies through their settings</li>
              <li>You can delete all cookies that are already on your computer</li>
              <li>You can set most browsers to prevent cookies from being placed</li>
              <li>Note that disabling cookies may affect the functionality of our website</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Updates to This Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about our use of cookies, please contact us:
            </p>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-gray-700">Email: mnyangwesofoundation@gmail.com</p>
              <p className="text-gray-700">Phone:  +254 722 383 923</p>
              <p className="text-gray-700">Postal Address: 189-50314, EMUHAYA,  </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;
