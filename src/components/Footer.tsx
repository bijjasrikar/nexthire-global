import React from 'react';
import Link from 'next/link';
import { Briefcase, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#020617] text-slate-400 border-t border-white/5 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <div className="bg-primary-600 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <Briefcase size={22} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">NEXTHIRE</span>
            </Link>
            <p className="text-lg text-slate-500 max-w-sm leading-relaxed mb-8">
              Connecting elite Indian talent with the world's most innovative organizations through precision-focused recruitment.
            </p>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-white mb-8">Platform</h3>
              <ul className="space-y-4 font-bold">
                <li><Link href="/" className="hover:text-primary-500 transition-colors">Home</Link></li>
                <li><Link href="/jobs" className="hover:text-primary-500 transition-colors">Find Jobs</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Services</Link></li>
                <li><Link href="/about" className="hover:text-primary-500 transition-colors">Our Story</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-white mb-8">Specialties</h3>
              <ul className="space-y-4 font-bold">
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Tech Sourcing</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Leadership</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">HR Strategy</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Global Ops</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-xs font-black uppercase tracking-widest text-white mb-8">Contact</h3>
              <ul className="space-y-6">
                <li className="flex flex-col"><span className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-1">Base</span><span className="font-bold text-slate-300">HITEC City, Hyderabad</span></li>
                <li className="flex flex-col"><span className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-1">Email</span><span className="font-bold text-slate-300">hello@nexthire.global</span></li>
              </ul>
            </div>
          </div>

        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-black uppercase tracking-widest text-slate-700">© 2026 NEXTHIRE GLOBAL. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10 text-xs font-black uppercase tracking-widest">
            <Link href="/privacy" className="text-slate-700 hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-slate-700 hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
