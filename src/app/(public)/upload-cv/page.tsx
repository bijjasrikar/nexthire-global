"use client";

import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function UploadCVPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        {isSubmitted ? (
          <div className="bg-slate-50 border border-slate-100 p-16 text-center">
            <div className="mx-auto w-24 h-24 bg-primary-50 text-primary-700 rounded-none flex items-center justify-center mb-8">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">CV Submitted Successfully</h2>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              Our specialized consultants will review your professional profile and contact you once a suitable opportunity arises.
            </p>
            <Button onClick={() => setIsSubmitted(false)} className="rounded-none px-10 h-14 bg-slate-900 text-white hover:bg-slate-800 font-bold uppercase tracking-widest text-sm">
              Submit Another Profile
            </Button>
          </div>
        ) : (
          <div className="border border-slate-100 shadow-2xl overflow-hidden">
            <div className="p-12 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-6 mb-4">
                 <div className="w-16 h-16 bg-primary-700 text-white flex items-center justify-center shrink-0">
                    <Upload size={32} />
                 </div>
                 <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight uppercase">Registration</h1>
                    <p className="text-slate-600 font-medium">Join our global professional database.</p>
                 </div>
              </div>
            </div>

            <div className="p-12">
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">First Name</label>
                    <input required className="w-full border-b-2 border-slate-200 focus:border-primary-700 outline-none py-3 text-lg transition-colors" placeholder="John" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Last Name</label>
                    <input required className="w-full border-b-2 border-slate-200 focus:border-primary-700 outline-none py-3 text-lg transition-colors" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Work Email</label>
                    <input type="email" required className="w-full border-b-2 border-slate-200 focus:border-primary-700 outline-none py-3 text-lg transition-colors" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Phone Number</label>
                    <input type="tel" required className="w-full border-b-2 border-slate-200 focus:border-primary-700 outline-none py-3 text-lg transition-colors" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Current Location</label>
                    <input required className="w-full border-b-2 border-slate-200 focus:border-primary-700 outline-none py-3 text-lg transition-colors" placeholder="e.g. Hyderabad, TS" />
                </div>

                <div className="flex flex-col gap-4 pt-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Upload CV (PDF, DOCX)</label>
                  <div className="relative group">
                    <input id="file-upload" type="file" className="hidden" required accept=".pdf,.doc,.docx" />
                    <label 
                      htmlFor="file-upload"
                      className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 bg-slate-50 hover:border-primary-700 hover:bg-white transition-all cursor-pointer group"
                    >
                      <FileText className="h-12 w-12 text-slate-400 mb-4 group-hover:text-primary-700 transition-colors" />
                      <span className="font-bold text-slate-900 mb-1">Click to browse or drag and drop</span>
                      <span className="text-sm text-slate-500">PDF, DOC, DOCX up to 10MB</span>
                    </label>
                  </div>
                </div>

                <div className="pt-8">
                  <Button type="submit" size="lg" className="w-full rounded-none h-16 bg-primary-700 text-white hover:bg-primary-800 font-bold text-lg uppercase tracking-widest shadow-xl shadow-primary-900/10">
                    Register Now <ArrowRight className="ml-3" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
