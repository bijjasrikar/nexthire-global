"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Building2, Users, Target, Globe, Briefcase, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      
      {/* Hero Section - Split Layout */}
      <section className="relative bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 px-6 py-20 lg:py-32 z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Finding the right <span className="text-primary-700">job or talent</span> is challenging – we make it easier.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                With deep industry expertise, we connect exceptional talent with businesses that need them, creating opportunities for lasting success.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/jobs">
                  <Button size="lg" className="rounded-none px-10 h-14 bg-primary-700 text-white hover:bg-primary-800 font-bold text-lg">
                    Looking for a job
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-none px-10 h-14 border-primary-700 text-primary-700 hover:bg-primary-50 font-bold text-lg">
                    Looking to hire
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 relative h-[400px] lg:h-[700px] w-full">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Indian Team" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-transparent lg:block hidden"></div>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
            <div className="bg-white p-10 shadow-2xl border-t-4 border-primary-700 group hover:-translate-y-2 transition-transform duration-300">
              <div className="text-primary-700 mb-6"><Search size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Jobs in India</h3>
              <p className="text-slate-600 mb-8">Browse hundreds of active roles across technology, engineering, and finance.</p>
              <Link href="/jobs" className="text-primary-700 font-bold inline-flex items-center group-hover:gap-3 transition-all">
                Search Jobs <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
            
            <div className="bg-white p-10 shadow-2xl border-t-4 border-slate-900 group hover:-translate-y-2 transition-transform duration-300">
              <div className="text-slate-900 mb-6"><Building2 size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Submit Vacancy</h3>
              <p className="text-slate-600 mb-8">Partner with us to find elite talent for your organization's growth.</p>
              <Link href="/contact" className="text-slate-900 font-bold inline-flex items-center group-hover:gap-3 transition-all">
                Register Vacancy <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>

            <div className="bg-white p-10 shadow-2xl border-t-4 border-primary-700 group hover:-translate-y-2 transition-transform duration-300">
              <div className="text-primary-700 mb-6"><Users size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Submit your CV</h3>
              <p className="text-slate-600 mb-8">Join our database and let our consultants find the perfect match for you.</p>
              <Link href="/upload-cv" className="text-primary-700 font-bold inline-flex items-center group-hover:gap-3 transition-all">
                Register CV <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">Our Expertise</h2>
              <h3 className="text-4xl font-bold text-slate-900 leading-tight">We specialize in connecting organizations with top-tier talent.</h3>
            </div>
            <Link href="/services">
              <Button variant="outline" className="rounded-none px-8 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all">View All Industries</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, title: 'Engineering & Manufacturing' },
              { icon: TrendingUp, title: 'Trading & Commerce' },
              { icon: Globe, title: 'Logistics & Supply Chain' },
              { icon: Briefcase, title: 'Accounting & Finance' },
              { icon: Target, title: 'Sales & Marketing' },
              { icon: Users, title: 'Human Resources' },
              { icon: Award, title: 'Executive Search' },
              { icon: Building2, title: 'Automotive' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 border border-slate-200 hover:border-primary-700 transition-colors text-center">
                <div className="text-slate-400 mb-4 flex justify-center"><item.icon size={32} /></div>
                <h4 className="font-bold text-slate-900">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">36</p>
              <p className="text-primary-200 uppercase tracking-widest text-sm">Global Locations</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">12</p>
              <p className="text-primary-200 uppercase tracking-widest text-sm">Countries</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">1000+</p>
              <p className="text-primary-200 uppercase tracking-widest text-sm">Expert Consultants</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">10k+</p>
              <p className="text-primary-200 uppercase tracking-widest text-sm">Placements Yearly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Latest Job Openings</h2>
            <p className="text-slate-600">Start your journey toward a fulfilling career today.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'HR & Admin Executive', salary: 'INR 500,000 - 550,000 (Annual)', loc: 'Mumbai' },
              { title: 'Accounting Manager', salary: 'INR 2,000,000 - 3,000,000 (Annual)', loc: 'Gurugram' },
              { title: 'Procurement Specialist', salary: 'INR 800,000 - 900,000 (Annual)', loc: 'Bengaluru' }
            ].map((job, idx) => (
              <div key={idx} className="border border-slate-100 p-8 hover:shadow-xl transition-shadow flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{job.title}</h4>
                  <p className="text-primary-700 font-bold text-sm mb-4">{job.salary}</p>
                  <p className="text-slate-500 text-sm mb-6 flex items-center gap-2"><Globe size={14}/> {job.loc}</p>
                </div>
                <Link href="/jobs" className="text-slate-900 font-black text-xs uppercase tracking-widest border-b-2 border-primary-700 pb-1 inline-block w-max hover:text-primary-700 transition-colors">
                  Read More
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link href="/jobs">
              <Button size="lg" className="rounded-none px-12 h-14 bg-slate-900 text-white hover:bg-slate-800 font-bold">
                View All Jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">Partner with a global specialist recruitment consultancy.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/contact">
              <Button size="lg" className="rounded-none px-12 h-14 bg-primary-700 text-white hover:bg-primary-800 font-bold text-lg">
                Register a Vacancy
              </Button>
            </Link>
            <Link href="/upload-cv">
              <Button size="lg" variant="outline" className="rounded-none px-12 h-14 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold text-lg transition-all">
                Submit your CV
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
