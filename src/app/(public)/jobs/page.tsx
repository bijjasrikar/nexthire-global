import React from 'react';
import Link from 'next/link';
import { Search, MapPin, Briefcase, Clock, Building, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Dummy data for initial preview
const dummyJobs = [
  { id: '1', title: 'Senior Frontend Developer', company: 'TechCorp Global', location: 'Remote', type: 'Full-time', salary: '₹12L - ₹15L' },
  { id: '2', title: 'Product Manager', company: 'Innovate Solutions', location: 'Bengaluru, KA', type: 'Full-time', salary: '₹15L - ₹20L' },
  { id: '3', title: 'UX/UI Designer', company: 'Creative Studio', location: 'Mumbai, MH', type: 'Contract', salary: '₹1000/hr' },
];

export default function JobsPage() {
  return (
    <div className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Modern Header */}
      <div className="mb-20">
        <h1 className="text-6xl font-black text-white mb-6 tracking-tighter uppercase">Marketplace.</h1>
        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed mb-12">
          Discover high-impact opportunities with the world's most innovative organizations.
        </p>

        {/* Floating Search Bar */}
        <div className="bg-white/5 backdrop-blur-3xl p-2 rounded-[30px] border border-white/10 shadow-2xl flex flex-col md:flex-row gap-2">
          <div className="flex-grow relative flex items-center px-4">
            <Search className="text-slate-500 mr-3" size={20} />
            <input 
              type="text" 
              placeholder="Search by title or company..." 
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-600 h-14"
            />
          </div>
          <div className="md:w-1/4 border-l border-white/10 px-4 flex items-center">
            <MapPin className="text-slate-500 mr-3" size={20} />
            <input 
              type="text" 
              placeholder="Location" 
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-600 h-14"
            />
          </div>
          <Button size="lg" className="rounded-2xl px-10 h-14 bg-white text-black hover:bg-slate-200 font-black uppercase tracking-tight">
            Search
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-12">
        {/* Filters Panel */}
        <div className="md:col-span-3 space-y-8">
          <div className="bg-white/5 border border-white/10 p-8 rounded-[40px]">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-6">Employment Type</h3>
            <div className="space-y-4">
              {['Full-time', 'Part-time', 'Contract', 'Freelance'].map(type => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="rounded-lg border-white/10 bg-white/5 text-primary-600 focus:ring-primary-500 w-5 h-5 transition-all" />
                  <span className="text-slate-400 group-hover:text-white transition-colors font-bold">{type}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Jobs Feed */}
        <div className="md:col-span-9 space-y-6">
          {dummyJobs.map(job => (
            <div key={job.id} className="bg-white/5 border border-white/10 rounded-[50px] p-10 hover:border-primary-500/50 transition-all group relative overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-black tracking-widest uppercase">{job.type}</span>
                    <span className="text-slate-500 text-xs font-black uppercase tracking-widest">{job.company}</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-3 tracking-tight group-hover:text-primary-400 transition-colors uppercase italic">{job.title}</h2>
                  <div className="flex items-center gap-2 text-slate-400 font-bold">
                    <MapPin size={16} className="text-primary-500" /> {job.location}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-6 h-full justify-between">
                  <span className="text-2xl font-black text-white tracking-tighter">{job.salary}</span>
                  <Link href={`/jobs/${job.id}`} className="inline-flex items-center justify-center rounded-2xl font-black transition-all bg-white text-black hover:bg-slate-200 h-14 px-10 text-lg uppercase tracking-tight shadow-xl shadow-white/5">
                    DETAILS
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
