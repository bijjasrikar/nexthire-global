import React from 'react';
import Link from 'next/link';
import { Search, MapPin, Briefcase, Clock, Building } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

// Dummy data for initial preview
const dummyJobs = [
  { id: '1', title: 'Senior Frontend Developer', company: 'TechCorp Global', location: 'Remote', type: 'Full-time', salary: '₹12L - ₹15L' },
  { id: '2', title: 'Product Manager', company: 'Innovate Solutions', location: 'Bengaluru, KA', type: 'Full-time', salary: '₹15L - ₹20L' },
  { id: '3', title: 'UX/UI Designer', company: 'Creative Studio', location: 'Mumbai, MH', type: 'Contract', salary: '₹1000/hr' },
];

export default function JobsPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Find Your Next Job</h1>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-3 top-3.5 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Job title or keyword" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="md:w-1/3 relative">
              <MapPin className="absolute left-3 top-3.5 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Location" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <Button size="lg" className="rounded-xl w-full md:w-auto">
              Search
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Job Type</h3>
              <div className="space-y-3">
                {['Full-time', 'Part-time', 'Contract', 'Freelance'].map(type => (
                  <label key={type} className="flex items-center gap-3">
                    <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4" />
                    <span className="text-slate-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Job List */}
          <div className="md:col-span-3 space-y-4">
            {dummyJobs.map(job => (
              <div key={job.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-2">
                      <Link href={`/jobs/${job.id}`} className="hover:text-primary-600 transition-colors">
                        {job.title}
                      </Link>
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-4">
                      <div className="flex items-center gap-1.5"><Building size={16}/> {job.company}</div>
                      <div className="flex items-center gap-1.5"><MapPin size={16}/> {job.location}</div>
                      <div className="flex items-center gap-1.5"><Clock size={16}/> {job.type}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between h-full">
                    <span className="text-primary-600 font-medium mb-4 block">{job.salary}</span>
                    <Link href={`/jobs/${job.id}`} className="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 border border-primary-200 text-primary-700 hover:bg-primary-50 h-11 px-6 text-base">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
