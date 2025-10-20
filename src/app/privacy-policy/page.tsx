"use client";

import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-12">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Privacy Policy
        </h1>

        <p className="mb-4 text-sm text-gray-600 text-center">
          Last updated: October 20, 2025
        </p>

        <section className="space-y-6 text-base leading-relaxed">
          <p>
            At <strong>Your Website Name</strong>, we respect your privacy and
            are committed to protecting your personal information. This Privacy
            Policy explains how we collect, use, and safeguard your data when
            you visit our website.
          </p>

          <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email
            address, and contact details when you fill out forms, subscribe to
            our newsletter, or interact with our services.
          </p>

          <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
          <p>
            The information we collect is used to:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Provide and improve our services</li>
            <li>Respond to your inquiries and support requests</li>
            <li>Send you updates or promotional materials (only with consent)</li>
          </ul>

          <h2 className="text-xl font-semibold mt-6">3. Cookies</h2>
          <p>
            We use cookies to enhance your browsing experience. You can choose
            to disable cookies in your browser settings, but some features of
            our website may not function properly as a result.
          </p>

          <h2 className="text-xl font-semibold mt-6">4. Data Protection</h2>
          <p>
            We take appropriate measures to protect your personal data from
            unauthorized access, alteration, or destruction.
          </p>

          <h2 className="text-xl font-semibold mt-6">5. Third-Party Services</h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of these websites.
          </p>

          <h2 className="text-xl font-semibold mt-6">6. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. The updated version
            will be posted on this page with a revised “Last updated” date.
          </p>

          <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at:  
            <br />
            <a
              href="mailto:your@email.com"
              className="text-blue-600 hover:underline"
            >
              your@email.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;
