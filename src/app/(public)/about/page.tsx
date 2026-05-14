import React from 'react';

export default function AboutPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">About NextHire Global</h1>
      <p className="text-lg text-slate-600 mb-12 max-w-3xl">
        We are a leading global recruitment agency dedicated to connecting exceptional talent with world-class organizations.
      </p>
      
      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600">
            To empower professionals to achieve their career aspirations and help businesses thrive by building high-performing teams.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h2>
          <ul className="space-y-2 text-slate-600">
            <li>✓ Integrity in everything we do</li>
            <li>✓ Excellence in service delivery</li>
            <li>✓ Diversity and inclusion</li>
            <li>✓ Continuous innovation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
