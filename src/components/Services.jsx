import React from 'react';
import { Layout, Code2, CloudLightning, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const servicesData = [
    {
      icon: <Layout className="w-8 h-8 text-red-400" />,
      title: "Conversion Landing Page",
      description: "A super-fast single-page website built with Wordpress and Elementor,designed to convert your social media ad leads into customers.",
      features: ["Fully Responsive", "Elementor Pro Layout", "Contact Form Integration", "Within 2 Days-Delivery"]
    },
    {
      icon: <Code2 className="w-8 h-8 text-blue-400" />,
      title: "Custom MERN Application",
      description: "An advanced web system built with React, Node.js, and MongoDB. Best suited for custom admin dashboard and complex functionalities.",
      features: ["JWT Secure Authentication", "REST API Development", "Clean Component Architecture", "Dynamic Database Integration"]
    },
    {
      icon: <CloudLightning className="w-8 h-8 text-green-400" />,
      title: "AWS Cloud & Deployment",
      description: "Professional cloud setup and zero-downtime deployment optimization to keep your website secure and always available on the internet.",
      features: ["AWS EC2 / S3 Storage Setup", "Vercel & Netlify Automation", "Custom Domain & SSL Secure", "Cloudflare CDN Speed Setup"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-950 px-6 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Services Designed To <span className="relative inline-block text-amber-500 font-extrabold px-2">

  {/* Layer 1: Left Pulsing Magic Star */}
  <span className="absolute -top-1 -left-2 text-[10px] text-yellow-300 opacity-80 animate-ping">✦</span>
  <span className="absolute -top-1 -left-2 text-[10px] text-yellow-400">✦</span>  
  {/* Layer 2: Right Floating Magic Star */}
  <span className="absolute -bottom-1 -right-2 text-[8px] text-amber-400 animate-pulse delay-300">✦</span>  
  {/* Layer 3: Text ke peeche ka Premium Glow (Light Beam Effect) */}
  <span className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-lg blur-md scale-100 pointer-events-none animate-pulse" />
  {/* The Actual Text */}
  <span className="relative z-10 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
    Grow</span></span>Your Business</h2>

    
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            High-performance Web Development solutions designed for maximum conversion without unnecessary costs.
          </p>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-gray-900/40 border border-gray-800/80 hover:border-gray-700/60 transition-all duration-300 flex flex-col justify-between hover:transform hover:-translate-y-1 group">
              <div>
                {/* Icon Container */}
                <div className="p-3 bg-gray-900 rounded-xl w-fit mb-6 border border-gray-800 group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature Bullet Points */}
                <ul className="space-y-3 border-t border-gray-800/60 pt-6">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} class="flex items-start gap-3 text-xs md:text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inquire Action Button */}
              <div class="mt-8">
                <a 
                  href="https://wa.me/916394227335" 
                  class="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl border border-gray-800 text-sm font-semibold text-gray-300 bg-gray-900/50 hover:bg-amber-400 hover:text-black hover:border-amber-400 transition-all duration-200 text-center"
                >
                  Inquire For Details
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}