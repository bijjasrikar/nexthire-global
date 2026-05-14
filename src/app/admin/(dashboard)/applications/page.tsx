import React from 'react';
import { Download, ExternalLink, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminApplicationsPage() {
  const applications = [
    { id: '1', candidate: 'John Doe', email: 'john@example.com', job: 'Senior Frontend Developer', status: 'Pending', date: 'May 14, 2026' },
    { id: '2', candidate: 'Jane Smith', email: 'jane.s@example.com', job: 'Product Manager', status: 'Reviewed', date: 'May 13, 2026' },
    { id: '3', candidate: 'Michael Brown', email: 'mikeb@example.com', job: 'Senior Frontend Developer', status: 'Rejected', date: 'May 12, 2026' },
    { id: '4', candidate: 'Sarah Williams', email: 'sarah.w@example.com', job: 'UX/UI Designer', status: 'Accepted', date: 'May 10, 2026' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-amber-100 text-amber-800';
      case 'Reviewed': return 'bg-blue-100 text-blue-800';
      case 'Accepted': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <div className="relative w-64">
            <input 
              type="text" 
              placeholder="Search applicants..." 
              className="w-full pl-4 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-2" /> Filter
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Candidate</th>
              <th className="px-6 py-4 font-medium">Applied For</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium text-right">Resume</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">{app.candidate}</p>
                  <p className="text-sm text-slate-500">{app.email}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{app.job}</td>
                <td className="px-6 py-4">
                  <select 
                    className={`text-xs font-medium px-2.5 py-1 rounded-full border-none focus:ring-0 cursor-pointer ${getStatusColor(app.status)}`}
                    defaultValue={app.status}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{app.date}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3 text-primary-600">
                    <button className="hover:text-primary-800 transition-colors flex items-center gap-1 text-sm font-medium">
                      <Download size={16}/> DL
                    </button>
                    <button className="hover:text-primary-800 transition-colors flex items-center gap-1 text-sm font-medium">
                      <ExternalLink size={16}/> View
                    </button>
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
