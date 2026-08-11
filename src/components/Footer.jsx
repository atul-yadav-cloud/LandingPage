import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0b0f19] text-gray-400 border-t border-gray-900 pt-16 pb-8 px-6 relative overflow-hidden">
      {/* Background Subtle Cyber Glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Top Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-gray-900">
          
          {/* Column 1: Brand & Statement */}
          <div className="space-y-4">
            <div className="text-xl font-bold tracking-wider text-amber-500">
              ATUL<span className="text-white">DESIGNS</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
We provide high-converting landing pages and secure AWS cloud deployments that boost your business's conversions and digital presence.            </p>
            {/* Social Media Handlers - Plain Text Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://linkedin.com/in/atul-yadav-cloud" target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-gray-400 hover:text-white hover:border-gray-700 transition duration-200">
                LinkedIn
              </a>
              <a href="https://twitter.com/theatul09" target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-gray-400 hover:text-white hover:border-gray-700 transition duration-200">
                Twitter
              </a>
              <a href="https://github.com/atul-yadav-cloud" target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-gray-400 hover:text-white hover:border-gray-700 transition duration-200">
                GitHub
              </a>
            </div>
          </div>

          {/* Column 2: Direct Contact Channels */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">Direct Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <a href="mailto:atulpratap.0108@gmail.com" className="hover:text-white transition">atulpratap.0108@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <a href="https://wa.me/916394227335" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">+91 6394227335 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span className="text-gray-400">Available Globally (Remote)</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust Badges & Secure Payments */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">Secure Payments Accepted</h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Milestone-based secure transfer systems. Full payment after the verification of the Final-Project.
            </p>
            
            {/* Payment Method Badges Layout */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-900 text-xs font-medium text-gray-300">
                UPI / Bank
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-900 text-xs font-medium text-gray-300">
                PayPal (US/UK)
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-950 border border-gray-900 text-xs font-medium text-gray-300">
                Stripe Escrow
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Quick Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-600">
          <div>
            &copy; {currentYear} ATULDESIGNS. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <a href="#services" className="hover:text-gray-400 transition">Services</a>
            <a href="#work" className="hover:text-gray-400 transition">Portfolio</a>
            <a href="https://wa.me" target="_blank" rel="noopener noreferrer" className="text-amber-500 font-medium hover:text-yellow-400 transition">
              Let's Start &rarr;
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
