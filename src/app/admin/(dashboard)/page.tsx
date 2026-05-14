import React from 'react';
import { Briefcase, Users, FileText, TrendingUp } from 'lucide-react';

export default function AdminDashboardPage() {
  const stats = [
    { name: 'Active Jobs', value: '45', icon: Briefcase, change: '+12%' },
    { name: 'Total Applications', value: '1,248', icon: Users, change: '+24%' },
    { name: 'New Resumes', value: '86', icon: FileText, change: '+4%' },
    { name: 'Placement Rate', value: '89%', icon: TrendingUp, change: '+2%' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between">
              <div className="bg-primary-50 p-3 rounded-xl">
                <stat.icon className="h-6 w-6 text-primary-600" />
              </div>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-slate-500">{stat.name}</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Applications</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">John Doe</p>
                    <p className="text-xs text-slate-500">Applied for Senior Frontend Developer</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Active Jobs</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">Senior React Developer</p>
                  <p className="text-xs text-slate-500">TechCorp Global • Remote</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">24</p>
                  <p className="text-xs text-slate-500">Applicants</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
