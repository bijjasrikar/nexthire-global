import React from 'react';
import Link from 'next/link';
import { Briefcase, Mail, Phone, MapPin, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 border-b border-white/10 pb-16">
          
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="bg-primary-700 text-white p-1.5 rounded-none">
                <Briefcase size={22} />
              </div>
              <span className="text-2xl font-bold tracking-tight">NextHire<span className="text-primary-700">Global</span></span>
            </Link>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-8">
              A leading global recruitment agency, our specialised consultants empower your job search and recruitment needs in India and beyond.
            </p>
            <div className="flex gap-4">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-700 transition-colors cursor-pointer"><Globe size={20} /></div>
               {/* Add other icons if needed */}
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary-700 mb-8">Quick Links</h3>
              <ul className="space-y-4 text-slate-300 font-medium">
                <li><Link href="/" className="hover:text-primary-500 transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-primary-500 transition-colors">About Us</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Services</Link></li>
                <li><Link href="/jobs" className="hover:text-primary-500 transition-colors">Jobs in India</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary-700 mb-8">Expertise</h3>
              <ul className="space-y-4 text-slate-300 font-medium">
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Automotive</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Engineering</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Logistics</Link></li>
                <li><Link href="/services" className="hover:text-primary-500 transition-colors">Trading</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary-700 mb-8">Contact Us</h3>
              <ul className="space-y-6 text-slate-300">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-primary-700 shrink-0" />
                  <span className="text-sm">HITEC City, Madhapur, Hyderabad, Telangana 500081</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={20} className="text-primary-700 shrink-0" />
                  <span className="text-sm font-bold">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={20} className="text-primary-700 shrink-0" />
                  <span className="text-sm">contact@nexthireglobal.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} NEXTHIRE GLOBAL INDIA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
