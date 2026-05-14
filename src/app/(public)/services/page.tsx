import React from 'react';

export default function ServicesPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">Our Services</h1>
      <p className="text-lg text-slate-600 mb-12 max-w-3xl leading-relaxed">
        Comprehensive recruitment solutions tailored to your unique needs across diverse industries.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-10 shadow-sm border border-slate-100 border-t-4 border-primary-700">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-tight">For Employers</h2>
          <ul className="space-y-6">
            <li className="flex flex-col"><span className="font-bold text-primary-700">Executive Search</span><span className="text-slate-600">Retained search for C-level and critical leadership roles.</span></li>
            <li className="flex flex-col"><span className="font-bold text-primary-700">Permanent Placement</span><span className="text-slate-600">Finding the perfect long-term fit for your organization.</span></li>
            <li className="flex flex-col"><span className="font-bold text-primary-700">Contract Staffing</span><span className="text-slate-600">Flexible workforce solutions for your project needs.</span></li>
          </ul>
        </div>
        <div className="bg-white p-10 shadow-sm border border-slate-100 border-t-4 border-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-tight">For Job Seekers</h2>
          <ul className="space-y-6">
            <li className="flex flex-col"><span className="font-bold text-slate-900">Career Acceleration</span><span className="text-slate-600">Expert guidance on your professional trajectory.</span></li>
            <li className="flex flex-col"><span className="font-bold text-slate-900">Profile Optimization</span><span className="text-slate-600">Making your digital presence stand out to top firms.</span></li>
            <li className="flex flex-col"><span className="font-bold text-slate-900">Strategy Coaching</span><span className="text-slate-600">Tactical coaching to help you dominate your interviews.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
