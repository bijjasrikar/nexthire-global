import React from 'react';

export default function ServicesPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">Our Services</h1>
      <p className="text-lg text-slate-600 mb-12 max-w-3xl">
        Comprehensive recruitment solutions tailored to your unique needs.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">For Employers</h2>
          <ul className="space-y-4 text-slate-600">
            <li><strong>Executive Search:</strong> Retained search for C-level and critical leadership roles.</li>
            <li><strong>Permanent Placement:</strong> Finding the perfect long-term fit for your team.</li>
            <li><strong>Contract Staffing:</strong> Flexible workforce solutions for project-based needs.</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">For Job Seekers</h2>
          <ul className="space-y-4 text-slate-600">
            <li><strong>Career Counseling:</strong> Expert advice on your career trajectory.</li>
            <li><strong>Resume Optimization:</strong> Making your profile stand out to top employers.</li>
            <li><strong>Interview Preparation:</strong> Coaching to help you ace your interviews.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
