import React from 'react';

export default function ServicesPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl font-black text-white mb-8 tracking-tighter uppercase">Our Services</h1>
      <p className="text-xl text-slate-400 mb-16 max-w-3xl leading-relaxed">
        Next-gen recruitment solutions architected for the global marketplace.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] backdrop-blur-xl">
          <h2 className="text-3xl font-black text-primary-500 mb-8 tracking-tight uppercase">For Employers</h2>
          <ul className="space-y-6">
            <li className="flex flex-col"><span className="font-black text-white text-lg">EXECUTIVE SEARCH</span><span className="text-slate-400">Retained search for C-level and critical leadership roles.</span></li>
            <li className="flex flex-col"><span className="font-black text-white text-lg">PERMANENT PLACEMENT</span><span className="text-slate-400">Finding the perfect long-term fit for your organization.</span></li>
            <li className="flex flex-col"><span className="font-black text-white text-lg">CONTRACT STAFFING</span><span className="text-slate-400">Flexible workforce solutions for your project needs.</span></li>
          </ul>
        </div>
        <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] backdrop-blur-xl">
          <h2 className="text-3xl font-black text-primary-500 mb-8 tracking-tight uppercase">For Job Seekers</h2>
          <ul className="space-y-6">
            <li className="flex flex-col"><span className="font-black text-white text-lg">CAREER ACCELERATION</span><span className="text-slate-400">Expert guidance on your professional trajectory.</span></li>
            <li className="flex flex-col"><span className="font-black text-white text-lg">PROFILE OPTIMIZATION</span><span className="text-slate-400">Making your digital presence stand out to top firms.</span></li>
            <li className="flex flex-col"><span className="font-black text-white text-lg">STRATEGY COACHING</span><span className="text-slate-400">Tactical coaching to help you dominate your interviews.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
