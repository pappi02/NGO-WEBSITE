import React from "react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";

const PrivacyPolicyPage = () => {
  const lastUpdated = new Date().toLocaleDateString();

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroBanner
        title="Privacy Policy"
        subtitle="Your trust matters. Learn how we collect, protect, and use your personal data responsibly."
        backgroundImage="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-10 md:p-14 border border-gray-100">
          {/* Last Updated */}
          <div className="mb-8 text-center">
            <p className="text-sm text-gray-500">
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
          </div>

          {/* Intro */}
          <section className="mb-12 text-center">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are committed to respecting and protecting your privacy. This
              policy explains what information we collect, how we use it, and
              the choices you have regarding your data.
            </p>
          </section>

          {/* Sections */}
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Information We Collect
              </h2>
              <p className="text-gray-700 mb-4">
                We collect information to provide better services to our
                supporters, donors, and visitors. This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>
                  <strong>Personal Information:</strong> Name, email, phone,
                  address, donation details, volunteer applications.
                </li>
                <li>
                  <strong>Technical Information:</strong> IP address, browser
                  type, device info, and usage analytics.
                </li>
                <li>
                  <strong>Communication Data:</strong> Messages or feedback you
                  send to us.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. How We Use Your Data
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Process donations and issue receipts</li>
                <li>Send updates on programs and events</li>
                <li>Improve website experience and usability</li>
                <li>Maintain security and prevent fraud</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Sharing of Information
              </h2>
              <p className="text-gray-700">
                We do not sell or rent your personal information. We may share
                data with trusted partners (like payment processors) who assist
                in running our operations. These partners are required to
                protect your data and use it only for the agreed purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Data Security
              </h2>
              <p className="text-gray-700 mb-4">
                Your data security is important to us. We use:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>SSL encryption on our website</li>
                <li>Secure payment gateways for donations</li>
                <li>Access controls for sensitive data</li>
                <li>Regular security updates and audits</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Cookies & Tracking
              </h2>
              <p className="text-gray-700">
                We use cookies to improve your browsing experience, measure site
                performance, and personalize content. You can manage cookie
                preferences in your browser settings. See our{" "}
                <Link
                  to="/cookie-policy"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Cookie Policy
                </Link>{" "}
                for details.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Data Retention
              </h2>
              <p className="text-gray-700">
                We retain your personal data only as long as necessary to
                fulfill the purposes outlined in this policy, unless a longer
                retention period is required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Your Rights
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Right to access and request your data</li>
                <li>Right to request correction or deletion</li>
                <li>Right to withdraw consent at any time</li>
                <li>Right to opt out of marketing emails</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Children's Privacy
              </h2>
              <p className="text-gray-700">
                We do not knowingly collect data from children under 13. If you
                believe we have inadvertently collected such data, please
                contact us so we can delete it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. International Data Transfers
              </h2>
              <p className="text-gray-700">
                If you access our website from outside Kenya, your data may be
                transferred and processed in Kenya where our servers are
                located, subject to appropriate safeguards.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Updates to This Policy
              </h2>
              <p className="text-gray-700">
                We may update this policy from time to time to reflect changes
                in our practices or for legal reasons. The updated version will
                always be available on this page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                11. Contact Us
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <p className="text-gray-700">
                  <strong>Email:</strong> mnyangwesofoundation@gmail.com
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> +254 722 383 923
                </p>
                <p className="text-gray-700">
                  <strong>Postal Address:</strong> 189-50314,EMUHAYA
                </p>
                <p className="text-gray-700">
                  <strong>Address:</strong> Ilungu Shopping Centre, Emuhaya,
                  Kenya
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
