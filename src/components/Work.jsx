import React from 'react';
import { ExternalLink, Layers, Smartphone, Globe } from 'lucide-react';

export default function Work() {
  const projects = [
    {
      title: "SPHERE - Social Media Plateform",
      description: "MERN Stack se bana dynamic real-time data monitoring interface. Isme advanced charting tools aur optimized AWS hosting pipeline use kiya gaya hai.",
      tags: ["React", "Node.js", "MongoDB", "AWS EC2", "AWS S3-Storage", "Linux", "GitHub"],
      category: "MERN App",
      icon: <Layers className="w-5 h-5 text-amber-500" />,
      // 1. Is project ka alag link yahan dalein
      liveLink: "https://.netlify.app" 
    },
    {
      title: "IronPulse - Gym | Fitness WebPage",
      description: "WordPress aur Elementor se bana conversion-focused layout. Google PageSpeed Score 98+ ke sath high-ticket coaching programs bechne ke liye optimize kiya hai.",
      tags: ["HTML5", "TailwindCSS", "JavaScript", "AWS S3", "AWS CDN (CloudFront)", "GitHub"],
      category: "Landing Page",
      icon: <Smartphone className="w-5 h-5 text-blue-400" />,
      // 2. Is project ka alag link yahan dalein
      liveLink: "https://atulgym.netlify.app" 
    },
    {
      title: "Espresso - Cafeteria",
      description: "Secure digital transactions handle karne ke liye modern web dynamic portal, jiske components lightweight Tailwind CSS par fully responsive custom built hain.",
      tags: ["HTML5", "Tailwind CSS","GitHub", "Netlify Deploy", "SEO Optimized" ],
      category: "Web Design",
      icon: <Globe className="w-5 h-5 text-emerald-400" />,
      // 3. Is project ka alag link yahan dalein
      liveLink: "https://atulscafe.netlify.app/" 
    }
  ];

  return (
    <section id="work" className="py-24 bg-[#0F172A] px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Recent Work That Delivers <span className="text-amber-500">Results</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Bani-banayi dummy layouts nahi, balki business conversions ko track aur boost karne ke liye deploy kiye gaye optimized modern projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group p-6 rounded-2xl bg-gray-900/50 border border-gray-800/80 hover:border-gray-700/60 transition-all duration-300 flex flex-col justify-between hover:transform hover:-translate-y-1.5 shadow-xl shadow-black/10"
            >
              <div>
                <div className="h-44 rounded-xl bg-slate-950 border border-gray-800 flex items-center justify-center mb-6 relative overflow-hidden group-hover:border-gray-700 transition duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="p-4 bg-gray-900 rounded-2xl border border-gray-800">
                    {project.icon}
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-gray-900/90 border border-gray-800 text-[10px] font-semibold text-gray-400 tracking-wider uppercase">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-500 transition duration-200">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIndex) => (
                    <span 
                      key={tIndex} 
                      className="text-[10px] font-medium bg-slate-950 text-gray-400 px-2.5 py-1 rounded-md border border-gray-800/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* FIXED: Ab yeh anchor tag hamesha har project ke unique liveLink par bhejega */}
                <a 
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-amber-500 hover:text-yellow-400 transition"
                >
                  Live Preview Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
