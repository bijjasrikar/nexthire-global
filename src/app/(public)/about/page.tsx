import React from 'react';

export default function AboutPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">About NextHire Global</h1>
      <p className="text-lg text-slate-600 mb-12 max-w-3xl leading-relaxed">
        NextHire Global is a leading specialist recruitment consultancy dedicated to connecting organizations with top-tier talent across India and beyond.
      </p>
      
      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="bg-white p-10 shadow-sm border border-slate-100 border-t-4 border-primary-700">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600">
            To empower professionals to achieve their career aspirations and help businesses thrive by building high-performing teams.
          </p>
        </div>
        <div className="bg-white p-10 shadow-sm border border-slate-100 border-t-4 border-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h2>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-center gap-3"><span className="text-primary-700">✓</span> Integrity in everything we do</li>
            <li className="flex items-center gap-3"><span className="text-primary-700">✓</span> Excellence in service delivery</li>
            <li className="flex items-center gap-3"><span className="text-primary-700">✓</span> Diversity and inclusion</li>
            <li className="flex items-center gap-3"><span className="text-primary-700">✓</span> Continuous innovation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
