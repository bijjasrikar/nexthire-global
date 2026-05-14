import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  return (
    <div className="py-32 max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid md:grid-cols-2 gap-20">
        <div>
          <h1 className="text-6xl font-black text-white mb-8 tracking-tighter uppercase">Connect.</h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed">
            Whether you are an visionary leader looking to scale or elite talent ready for impact, let's architect your future.
          </p>
          <div className="space-y-8 text-slate-400">
            <div className="flex flex-col"><span className="text-xs font-black tracking-widest text-primary-500 uppercase mb-1">Electronic Mail</span><span className="text-xl font-bold text-white">contact@nexthireglobal.com</span></div>
            <div className="flex flex-col"><span className="text-xs font-black tracking-widest text-primary-500 uppercase mb-1">Direct Line</span><span className="text-xl font-bold text-white">+91 98765 43210</span></div>
            <div className="flex flex-col"><span className="text-xs font-black tracking-widest text-primary-500 uppercase mb-1">Global Base</span><span className="text-xl font-bold text-white">HITEC City, Madhapur, Hyderabad 500081</span></div>
          </div>
        </div>
        
        <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <h2 className="text-3xl font-black text-white mb-8 tracking-tight uppercase">Inquiry Form</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">First Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="John" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Last Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Work Email</label>
              <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="john@example.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Your Message</label>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all min-h-[150px]"
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" className="w-full rounded-2xl h-16 font-black text-lg bg-white text-black hover:bg-slate-200 shadow-xl shadow-white/5 uppercase">Send Intelligence</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
