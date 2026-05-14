import React from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, Building, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

// Dummy data for preview
const dummyJob = { 
  id: '1', 
  title: 'Senior Frontend Developer', 
  company: 'TechCorp Global', 
  location: 'Remote', 
  type: 'Full-time', 
  salary: '₹12L - ₹15L',
  description: 'We are looking for an experienced Frontend Developer to join our core product team. You will be responsible for architecting and building complex, high-performance web applications using React and Next.js.',
  requirements: [
    '5+ years of experience with React and modern web technologies.',
    'Strong proficiency in TypeScript, HTML5, and CSS3.',
    'Experience with state management libraries (Redux, Zustand, etc.).',
    'Familiarity with RESTful APIs and GraphQL.',
    'Excellent problem-solving skills and attention to detail.'
  ]
};

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  // In a real app, fetch job details using params.id
  
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/jobs" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-8">
          <ArrowLeft size={16} className="mr-2" /> Back to jobs
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-slate-100">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">{dummyJob.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-slate-600">
              <div className="flex items-center gap-2"><Building size={18}/> {dummyJob.company}</div>
              <div className="flex items-center gap-2"><MapPin size={18}/> {dummyJob.location}</div>
              <div className="flex items-center gap-2"><Clock size={18}/> {dummyJob.type}</div>
              <div className="flex items-center gap-2"><DollarSign size={18}/> {dummyJob.salary}</div>
            </div>
          </div>

          <div className="p-8 grid md:grid-cols-3 gap-12">
            {/* Job Details */}
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Job Description</h2>
                <p className="text-slate-600 leading-relaxed">
                  {dummyJob.description}
                </p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Requirements</h2>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  {dummyJob.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Application Form */}
            <div className="md:col-span-1">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 sticky top-24">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Apply Now</h3>
                <form className="space-y-4">
                  <Input label="Full Name" placeholder="John Doe" />
                  <Input label="Email" type="email" placeholder="john@example.com" />
                  <Input label="Phone" type="tel" placeholder="+1 234 567 8900" />
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700">Resume/CV</label>
                    <input 
                      type="file" 
                      accept=".pdf,.doc,.docx"
                      className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700">Cover Letter (Optional)</label>
                    <textarea 
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 min-h-[100px]"
                      placeholder="Why are you a great fit?"
                    />
                  </div>

                  <Button type="submit" className="w-full mt-2">Submit Application</Button>
                </form>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
