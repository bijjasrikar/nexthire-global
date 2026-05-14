import React from 'react';
import { Plus, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminJobsPage() {
  const jobs = [
    { id: '1', title: 'Senior Frontend Developer', company: 'TechCorp Global', location: 'Remote', status: 'Active', applicants: 24, date: 'May 10, 2026' },
    { id: '2', title: 'Product Manager', company: 'Innovate Solutions', location: 'Bengaluru, KA', status: 'Active', applicants: 12, date: 'May 12, 2026' },
    { id: '3', title: 'UX/UI Designer', company: 'Creative Studio', location: 'Mumbai, MH', status: 'Closed', applicants: 45, date: 'Apr 28, 2026' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <input 
            type="text" 
            placeholder="Search jobs..." 
            className="w-full pl-4 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
        </div>
        <Button size="sm">
          <Plus size={16} className="mr-2" /> Add New Job
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Job Title & Company</th>
              <th className="px-6 py-4 font-medium">Location</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Applicants</th>
              <th className="px-6 py-4 font-medium">Posted Date</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">{job.title}</p>
                  <p className="text-sm text-slate-500">{job.company}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{job.location}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    job.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'
                  }`}>
                    {job.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{job.applicants}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{job.date}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2 text-slate-400">
                    <button className="hover:text-primary-600 transition-colors p-1"><Edit size={16}/></button>
                    <button className="hover:text-red-600 transition-colors p-1"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
