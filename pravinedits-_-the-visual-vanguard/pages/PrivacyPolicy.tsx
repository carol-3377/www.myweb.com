
import React from 'react';
import { SiteSettings } from '../types';

const PrivacyPolicy: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate dark:prose-invert">
        <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>
        <p className="text-slate-500">Last updated: January 1, 2024</p>
        <p>
          At <strong>{settings.siteName}</strong>, we take your privacy seriously. This policy describes how we collect, use, and handle your data.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">1. Data Collection</h2>
        <p>We collect information you provide via our contact forms, such as name, email, and project details.</p>
        <h2 className="text-2xl font-bold mt-8 mb-4">2. Usage</h2>
        <p>We use your data strictly for project coordination and providing services requested.</p>
        <h2 className="text-2xl font-bold mt-8 mb-4">3. Security</h2>
        <p>Your media assets are stored on secure cloud servers and protected by industry-standard encryption.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
