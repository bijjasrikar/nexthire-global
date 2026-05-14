"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, Building2, Users, Target, CheckCircle2, Zap, Globe, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-white selection:bg-primary-500/30 overflow-x-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-900/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-accent-500/10 blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Zap size={14} className="animate-pulse" />
            Empowering India's Next-Gen Workforce
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-10"
          >
            HIRE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-500">BEYOND</span> <br />
            BOUNDARIES
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed"
          >
            NextHire Global is the state-of-the-art recruitment bridge connecting elite Indian talent with the world's most innovative organizations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="relative max-w-3xl mx-auto"
          >
            <div className="p-1 rounded-3xl bg-gradient-to-r from-primary-500/30 to-accent-500/30 backdrop-blur-3xl shadow-2xl">
              <div className="flex flex-col sm:flex-row gap-2 bg-[#020617]/80 rounded-[22px] p-2">
                <div className="flex-1 flex items-center px-4">
                  <Search size={22} className="text-slate-500 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Search roles like 'AI Engineer' or 'Product Lead'..." 
                    className="bg-transparent border-none focus:ring-0 w-full text-white placeholder-slate-600 h-12"
                  />
                </div>
                <Button size="lg" className="rounded-2xl px-10 h-14 bg-white text-black hover:bg-slate-200 transition-all font-bold">
                  Explore Jobs
                </Button>
              </div>
            </div>
            
            <div className="mt-8 flex justify-center gap-8 text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                150+ Open Roles
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-500"></div>
                Top 1% Talent
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Stats & Companies */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-[40px] p-10 flex flex-col justify-between group hover:bg-white/10 transition-all duration-500">
              <div className="flex justify-between items-start">
                <Globe className="text-primary-400" size={32} />
                <ArrowUpRight className="text-slate-600 group-hover:text-white transition-colors" size={24} />
              </div>
              <div>
                <h3 className="text-5xl font-bold mb-2">Global</h3>
                <p className="text-slate-400">Network spanning 15+ countries with localized expertise in the Indian market.</p>
              </div>
            </div>

            <div className="bg-primary-600 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl shadow-primary-900/20">
              <h4 className="text-6xl font-black">98%</h4>
              <p className="font-bold text-primary-100">Client Retention <br />Rate</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 flex flex-col justify-between">
              <ShieldCheck className="text-accent-500" size={32} />
              <div>
                <h4 className="text-4xl font-bold mb-1">Elite</h4>
                <p className="text-slate-400 text-sm">Vetted professionals only.</p>
              </div>
            </div>

            {/* Logo ticker mockup */}
            <div className="md:col-span-4 mt-6 overflow-hidden relative">
              <div className="flex gap-16 items-center animate-infinite-scroll py-8 grayscale opacity-40">
                {['TECHCORP', 'INNOVATE', 'GLOBALNET', 'FUTURE.AI', 'CLOUDSCALE', 'DATANEXUS', 'SOFTMIND', 'CYBERDRIVE'].map((l, i) => (
                  <span key={i} className="text-2xl font-black tracking-tighter whitespace-nowrap">{l}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services (Bento Style) */}
      <section className="py-32 relative z-10 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">CRAFTING <br />PARTNERSHIPS.</h2>
            <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
              We don't just fill seats. We architect high-performance teams and accelerate career trajectories through a precision-focused, AI-enhanced methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            <div className="md:col-span-8 group relative rounded-[40px] overflow-hidden bg-slate-800 h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop" 
                alt="Indian Business" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-12 flex flex-col justify-end">
                <h3 className="text-3xl font-bold mb-4">Strategic Sourcing</h3>
                <p className="text-slate-300 max-w-md">Our specialized consultants identify the top 1% of talent that matches your technical needs and cultural DNA.</p>
              </div>
            </div>

            <div className="md:col-span-4 bg-primary-950/50 border border-primary-800/50 rounded-[40px] p-12 flex flex-col justify-center">
              <Users className="text-primary-500 mb-8" size={48} />
              <h3 className="text-3xl font-bold mb-4">Leadership Placement</h3>
              <p className="text-slate-400 leading-relaxed">Finding C-level executives who can steer your organization toward global dominance.</p>
            </div>

            <div className="md:col-span-4 bg-white/5 border border-white/10 rounded-[40px] p-12">
              <Target className="text-accent-500 mb-8" size={48} />
              <h3 className="text-2xl font-bold mb-4">Market Intel</h3>
              <p className="text-slate-400">Data-driven insights into the Indian hiring landscape to help you stay ahead of the competition.</p>
            </div>

            <div className="md:col-span-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-[40px] p-12 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4">Ready to Hire?</h3>
                <p className="text-primary-100 text-lg mb-6 leading-relaxed">Let's discuss how we can build your dream team with India's best professionals.</p>
                <Button className="bg-white text-black hover:bg-slate-100 font-bold px-8 rounded-xl h-14">Get Started</Button>
              </div>
              <div className="w-48 h-48 bg-white/10 rounded-full blur-2xl shrink-0"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Modern Testimonials */}
      <section className="py-32 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-20 tracking-tighter">THE VERDICT.</h2>
          
          <div className="flex flex-col md:flex-row gap-8">
            {[
              { text: "The most innovative recruitment partner I've ever collaborated with. NextHire understands the DNA of Indian tech like no one else.", name: "Aarav Mehta", role: "CTO, FinFlow India" },
              { text: "They found us our entire engineering leadership team in 3 months. Exceptional speed and precision.", name: "Sanya Roy", role: "Founder, GreenGrid" }
            ].map((t, i) => (
              <div key={i} className="flex-1 bg-white/5 border border-white/10 p-12 rounded-[50px] text-left relative overflow-hidden group hover:border-primary-500/50 transition-colors">
                <div className="absolute top-0 right-0 p-8 text-primary-500/20 text-9xl font-serif leading-none group-hover:text-primary-500/40 transition-colors">"</div>
                <p className="text-2xl font-medium text-slate-200 mb-10 leading-relaxed relative z-10">{t.text}</p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 bg-primary-900 rounded-full flex items-center justify-center font-bold">{t.name[0]}</div>
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-primary-500 text-sm font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-[60px] p-20 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/20 blur-[100px] rounded-full"></div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 relative z-10 leading-none">JOIN THE <br />ELITE CIRCLE.</h2>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto relative z-10">
            Stop scrolling. Start growing. Connect with NextHire Global today and transform your professional destiny.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Button size="lg" className="rounded-2xl h-16 px-12 bg-white text-black hover:bg-slate-100 font-bold text-lg">
              Post a Job
            </Button>
            <Link href="/upload-cv">
              <Button size="lg" variant="outline" className="rounded-2xl h-16 px-12 border-white/20 text-white hover:bg-white/5 font-bold text-lg">
                Submit Profile
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-slate-600 text-sm z-10 relative">
        <p>© 2026 NextHire Global. Built for the modern world.</p>
      </footer>

    </div>
  );
}
