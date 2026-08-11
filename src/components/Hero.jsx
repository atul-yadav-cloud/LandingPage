import React, { useState } from 'react';
import { ShieldCheck, Zap, BarChart3, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section id='hero' className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#111c35] to-[#0F172A] px-6 pt-20">
      {/* Decorative Glow Blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 py-12">

        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-950/90 border border-gray-800/80 text-xs font-medium tracking-wide text-gray-300 mb-8 relative overflow-hidden shadow-2xl shadow-black group">  
  {/* Layer 1: Background me Dark Blackish Pulsing Shadow Aura Animation */}
  <span className="absolute inset-0 bg-linear-to-r from-black via-slate-950 to-black opacity-100 rounded-full blur-sm pointer-events-none scale-105 animate-pulse" />
  {/* Layer 2: Live Green Signal Dot (Existing) */}
  <span className="relative flex h-2 w-2 shrink-0 z-10">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
  </span>
  {/* Layer 3: Main Text Content */}
  <span className="relative z-10 font-medium text-gray-300">
    Available for Web Design & AWS Cloud Projects</span></div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 text-white">
          I Build <span className="bg-linear-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Blazing-Fast</span> Websites <br className="hidden md:inline" />
          That Turn Visitors Into Customers.
        </h1>

        {/* Sub-headline */}
        <p className="max-w-2xl mx-auto text-base md:text-xl text-gray-400 mb-10 leading-relaxed">
          Stop losing leads due to slow load times. Get custom-designed, fully optimized MERN or WordPress landing pages securely deployed on AWS cloud.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://wa.me/916394227335"
             target='_blank'
             rel='noopener noreferrer'
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-black font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition-all duration-200 text-center">
            Claim Free 1-Page Mockup <ArrowUpRight className="w-5 h-5" />
          </a>
          <a href="#work" className="w-full sm:w-auto px-8 py-4 bg-gray-950 border border-gray-800 text-white font-semibold rounded-xl hover:bg-gray-900 transition-all duration-200 text-center">
            View Recent Work
          </a>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 pt-12 border-t border-gray-800/60">
          <div className="flex flex-col items-center p-4">
            <Zap className="w-8 h-8 text-amber-500 mb-2" />
            <div className="text-xl font-bold text-white">Under 1.5s</div>
            <div className="text-xs text-gray-500 mt-1">Average Page Load Speed</div>
          </div>
          <div className="flex flex-col items-center p-4">
            <ShieldCheck className="w-8 h-8 text-blue-400 mb-2" />
            <div className="text-xl font-bold text-white">99.9% Uptime</div>
            <div className="text-xs text-gray-500 mt-1">Secure AWS Cloud Deployment</div>
          </div>
          <div className="flex flex-col items-center p-4">
            <BarChart3 className="w-8 h-8 text-green-400 mb-2" />
            <div className="text-xl font-bold text-white">100% Focused</div>
            <div className="text-xs text-gray-500 mt-1">Conversion Optimization Layout</div>
          </div>
        </div>
      </div>
    </section>
  );
}
