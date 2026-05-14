"use client";

import React, { useState } from 'react';
import { Upload, FileText, CheckCircle } from 'lucide-react';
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
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {isSubmitted ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
            <div className="mx-auto w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">CV Uploaded Successfully!</h2>
            <p className="text-lg text-slate-600 mb-8">
              Thank you for submitting your details. Our recruitment team will review your profile and contact you if there's a suitable match.
            </p>
            <Button onClick={() => setIsSubmitted(false)}>
              Submit Another Profile
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-primary-50 text-center">
              <div className="mx-auto w-16 h-16 bg-white text-primary-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Upload size={32} />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Submit Your Resume</h1>
              <p className="text-slate-600">
                Drop your CV here and let top employers find you.
              </p>
            </div>

            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input label="First Name" required placeholder="John" />
                  <Input label="Last Name" required placeholder="Doe" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Input label="Email Address" type="email" required placeholder="john@example.com" />
                  <Input label="Phone Number" type="tel" required placeholder="+91 98765 43210" />
                </div>

                <Input label="LinkedIn Profile (Optional)" type="url" placeholder="https://linkedin.com/in/johndoe" />
                
                <Input label="Current Location" required placeholder="e.g. Hyderabad, TS" />

                <div className="flex flex-col gap-1.5 pt-2">
                  <label className="text-sm font-medium text-slate-700">Upload CV (PDF, DOCX)</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="space-y-1 text-center">
                      <FileText className="mx-auto h-12 w-12 text-slate-400" />
                      <div className="flex text-sm text-slate-600 justify-center">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                        >
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" required accept=".pdf,.doc,.docx" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-slate-500">
                        PDF, DOC, DOCX up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Cover Letter / Additional Information</label>
                  <textarea 
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 min-h-[120px]"
                    placeholder="Tell us about your career goals and what you're looking for..."
                  />
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full">
                    Submit Profile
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
