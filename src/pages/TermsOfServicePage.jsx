import React from "react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";

const TermsOfServicePage = () => {
  const lastUpdated = new Date().toLocaleDateString();

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroBanner
        title="Terms of Service"
        subtitle="Clear, transparent, and fair policies to guide your use of our website and services."
        backgroundImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80"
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
              Welcome to Mary Nyangweso Foundation’s Terms of Service. These
              terms govern how you use our website, participate in our programs,
              and interact with our services. Please read them carefully to
              understand your rights and responsibilities.
            </p>
          </section>

          {/* Sections */}
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Introduction & Acceptance of Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing or using our website, making a donation, or joining
                our programs, you agree to these Terms of Service and all
                applicable laws. If you do not agree, please discontinue use of
                our services immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Definitions
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>
                  <strong>“We”, “Our”, “Us”</strong> refers to Mary Nyangweso
                  Foundation.
                </li>
                <li>
                  <strong>“You”, “User”</strong> refers to anyone accessing or
                  using our website and services.
                </li>
                <li>
                  <strong>“Services”</strong> includes our website, donation
                  platform, volunteer programs, events, and communications.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. User Responsibilities & Acceptable Use
              </h2>
              <p className="text-gray-700 mb-4">
                You agree to use our services responsibly and not to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Post illegal, harmful, or offensive content</li>
                <li>Interfere with or disrupt our website</li>
                <li>Attempt unauthorized access to our servers</li>
                <li>Use our content without permission</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Donations & Payments
              </h2>
              <p className="text-gray-700 leading-relaxed">
                All donations are voluntary and non-refundable unless otherwise
                required by law. We use secure payment processors (such as
                Paystack or Stripe) to handle transactions. Recurring donations
                can be canceled by contacting us at least 5 business days before
                the next scheduled charge.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Intellectual Property
              </h2>
              <p className="text-gray-700 leading-relaxed">
                All content, logos, videos, and images on our site are protected
                by copyright laws. You may not reproduce, distribute, or modify
                our content without written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Privacy & Data Protection
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We respect your privacy. Your personal data is handled in
                accordance with our{" "}
                <Link
                  to="/privacy-policy"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
                , which explains how we collect, use, and safeguard your
                information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Third-Party Links
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our website may include links to third-party sites. We are not
                responsible for their content, privacy practices, or terms of
                use. Please review their policies before engaging with them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Disclaimers & Limitation of Liability
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We provide our services “as is” without guarantees. We are not
                liable for any direct, indirect, or incidental damages arising
                from the use of our services or inability to access them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Termination of Access
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to suspend or terminate your access to our
                services at our sole discretion if we believe you have violated
                these terms or engaged in harmful conduct.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Governing Law & Dispute Resolution
              </h2>
              <p className="text-gray-700 leading-relaxed">
                These terms are governed by the laws of Kenya. Disputes shall be
                resolved first through good-faith negotiation, failing which
                they may be referred to arbitration or a competent court.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                11. Changes to These Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We may revise these terms from time to time. Changes will be
                posted on this page, and the date of the last update will be
                indicated. Your continued use of our services after changes
                indicates acceptance.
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
                  <strong>Postal Address:</strong> 189-50314, EMUHAYA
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

export default TermsOfServicePage;
