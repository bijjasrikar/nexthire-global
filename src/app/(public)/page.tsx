"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Building2, Users, Target, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary-50 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524492459423-5b23b5d0c735?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6"
            >
              Find Your Next <span className="text-primary-600">Dream Job</span> With NextHire Global
            </motion.h1>
            <motion.p 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-lg md:text-xl text-slate-600 mb-10"
            >
              We connect exceptional talent with world-class organizations. Your journey to a fulfilling career starts here.
            </motion.p>
            
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="bg-white p-2 rounded-2xl shadow-lg max-w-2xl mx-auto flex flex-col sm:flex-row gap-2"
            >
              <div className="relative flex-grow flex items-center">
                <Search className="absolute left-3 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Job title, keywords, or company" 
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-none focus:ring-0 text-slate-900"
                />
              </div>
              <Button size="lg" className="rounded-xl w-full sm:w-auto">
                Search Jobs
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Companies/Stats */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
            <div>
              <p className="text-3xl font-bold text-slate-900">500+</p>
              <p className="text-slate-500 mt-1">Companies Hiring</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">10k+</p>
              <p className="text-slate-500 mt-1">Active Jobs</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">50k+</p>
              <p className="text-slate-500 mt-1">Candidates Placed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">98%</p>
              <p className="text-slate-500 mt-1">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-slate-600">Comprehensive recruitment solutions tailored to your unique needs.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: Building2, title: 'For Employers', desc: 'Find top talent quickly with our customized staffing and executive search solutions.' },
              { icon: Users, title: 'For Job Seekers', desc: 'Discover career-defining opportunities across various industries globally.' },
              { icon: Target, title: 'HR Consulting', desc: 'Expert guidance on talent strategy, employer branding, and workforce planning.' }
            ].map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 text-primary-600">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <Link href="/services" className="text-primary-600 font-medium inline-flex items-center hover:text-primary-700">
                  Learn more <ArrowRight size={16} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop" 
              alt="Indian professional meeting" 
              className="rounded-2xl shadow-xl"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Choose NextHire Global?</h2>
            <div className="space-y-6">
              {[
                'Global network of top-tier professionals and leading organizations.',
                'AI-driven matching technology for faster, more accurate placements.',
                'Dedicated consultants with deep industry-specific expertise.',
                'Commitment to diversity, equity, and inclusion in hiring.'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="text-primary-500" size={24} />
                  </div>
                  <p className="text-slate-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/about" className="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 shadow-sm h-14 px-8 text-lg">
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-800 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-primary-700 opacity-50 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to transform your hiring or career?</h2>
          <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
            Whether you are looking to build a high-performing team or seeking your next big opportunity, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-900 hover:bg-slate-50">
              Find Talent
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
              Browse Jobs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
