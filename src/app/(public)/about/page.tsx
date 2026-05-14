import React from 'react';

export default function AboutPage() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl font-black text-white mb-8 tracking-tighter uppercase">About NextHire</h1>
      <p className="text-xl text-slate-400 mb-16 max-w-3xl leading-relaxed">
        We are a state-of-the-art global recruitment bridge dedicated to connecting elite Indian talent with world-class organizations.
      </p>
      
      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="bg-white/5 border border-white/10 p-10 rounded-[40px]">
          <h2 className="text-3xl font-black text-primary-500 mb-6 tracking-tight uppercase">Our Mission</h2>
          <p className="text-slate-400 leading-relaxed">
            To empower professionals to achieve their career aspirations and help businesses thrive by building high-performing teams.
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-10 rounded-[40px]">
          <h2 className="text-3xl font-black text-primary-500 mb-6 tracking-tight uppercase">Our Values</h2>
          <ul className="space-y-4 text-slate-400">
            <li className="flex items-center gap-3"><span className="text-primary-500 font-bold">✓</span> Integrity in everything we do</li>
            <li className="flex items-center gap-3"><span className="text-primary-500 font-bold">✓</span> Excellence in service delivery</li>
            <li className="flex items-center gap-3"><span className="text-primary-500 font-bold">✓</span> Diversity and inclusion</li>
            <li className="flex items-center gap-3"><span className="text-primary-500 font-bold">✓</span> Continuous innovation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
