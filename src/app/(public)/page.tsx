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
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-12 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-900/90 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1524492459423-5b23b5d0c735?q=80&w=2069&auto=format&fit=crop" 
            alt="Hyderabad Skyline" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary-400 uppercase bg-primary-950/50 border border-primary-800 rounded-full">
                Leading Recruitment Agency in India
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
                Your Next <span className="text-primary-500">Global Career</span> Move Starts Here
              </h1>
              <p className="text-xl text-slate-300 mb-12 max-w-2xl leading-relaxed">
                NextHire Global connects top-tier Indian talent with world-class organizations. From HITEC City to the world, we bridge the gap between ambition and opportunity.
              </p>
              
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-2xl max-w-2xl flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow flex items-center">
                  <Search className="absolute left-4 text-slate-300" size={22} />
                  <input 
                    type="text" 
                    placeholder="Search by role or company..." 
                    className="w-full pl-12 pr-4 py-4 bg-transparent border-none focus:ring-0 text-white placeholder-slate-400 text-lg"
                  />
                </div>
                <Button size="lg" className="rounded-xl px-8 h-14 text-lg">
                  Find Jobs
                </Button>
              </div>
              
              <div className="mt-12 flex flex-wrap gap-6 text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary-500" />
                  <span className="text-sm">Verified Employers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary-500" />
                  <span className="text-sm">Global Placements</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary-500" />
                  <span className="text-sm">Expert Career Advice</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract shapes for design */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by Global Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {/* Using text logos for now since they look cleaner in a row */}
            <span className="text-2xl font-bold text-slate-900 tracking-tighter">TECHCORP</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tighter">INNOVATE</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tighter">CREATIVE.CO</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tighter">GLOBALNET</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tighter">FUTURE.AI</span>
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

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600">Your simple path to professional success.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: '01', title: 'Upload Your CV', desc: 'Share your professional journey with us through our easy upload process.' },
              { step: '02', title: 'AI-Driven Matching', desc: 'Our advanced technology finds the perfect roles based on your skills and goals.' },
              { step: '03', title: 'Expert Interviews', desc: 'Prepare with our consultants and land your dream role with top employers.' }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 text-center bg-white p-6">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-8 text-2xl font-bold shadow-xl shadow-primary-200">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Premium Services</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Whether you're an ambitious professional or a growing organization, we provide the strategic edge you need to excel in the global market.
              </p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="h-12 px-8">View All Services</Button>
            </Link>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: Building2, title: 'Global Talent Sourcing', desc: 'Customized recruitment strategies for companies seeking high-impact leadership.' },
              { icon: Users, title: 'Career Acceleration', desc: 'Bespoke career guidance and placement for professionals ready for their next big leap.' },
              { icon: Target, title: 'Strategic HR Consulting', desc: 'Optimizing your workforce through expert talent management and organizational design.' }
            ].map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full"
              >
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-8 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{service.desc}</p>
                <Link href="/services" className="text-primary-600 font-bold inline-flex items-center group/link">
                  Explore <ArrowRight size={18} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-100 rounded-full blur-3xl z-0 opacity-50"></div>
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop" 
                alt="Indian professional meeting" 
                className="relative z-10 rounded-[40px] shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl z-20 hidden md:block border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">10,000+</p>
                    <p className="text-slate-500 text-sm">Candidates Placed</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10 leading-tight">Why Industry Leaders Trust <span className="text-primary-600">NextHire</span></h2>
              <div className="space-y-10">
                {[
                  { title: 'Global Network', desc: 'Unparalleled access to high-tier professionals across 15+ countries.' },
                  { title: 'Precision Matching', desc: 'Our AI-enhanced screening process reduces hiring time by 40%.' },
                  { title: 'Deep Expertise', desc: 'Specialized consultants who understand the nuances of your industry.' },
                  { title: 'Value Driven', desc: 'We prioritize culture-add and long-term retention over quick fills.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-6 group">
                    <div className="mt-1 w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-14">
                <Link href="/about">
                  <Button size="lg" className="h-16 px-10 text-xl rounded-2xl shadow-xl shadow-primary-200">
                    Discover Our Story
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-primary-950 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-16">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "NextHire found us a CTO in record time. Their understanding of the Indian tech landscape is unmatched.", author: "Rajesh Kumar", role: "CEO, TechSphere India" },
              { quote: "The most professional recruitment partner we've worked with. They truly care about finding the right cultural fit.", author: "Anjali Sharma", role: "HR Director, GlobalTech" },
              { quote: "Highly recommend for any organization looking to scale their engineering teams in Bengaluru.", author: "Vikram Reddy", role: "VPE, CloudScale" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 text-left">
                <p className="text-primary-400 text-6xl font-serif mb-4">"</p>
                <p className="text-xl text-slate-200 mb-8 italic leading-relaxed">{testimonial.quote}</p>
                <div>
                  <p className="font-bold text-lg">{testimonial.author}</p>
                  <p className="text-primary-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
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
