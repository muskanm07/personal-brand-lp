import React from 'react';
import { siteContent } from '../data/siteContent';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-300/80 py-10 px-6 antialiased relative z-10 shadow-sm">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        
        {/* Left Side: Brand & Copyright (Darkened for maximum readability) */}
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-700 tracking-wide">
            {siteContent.footer?.copyright || `© ${new Date().getFullYear()} OUTLIER. Todos los derechos reservados.`}
          </p>
        </div>

        {/* Right Side: Legal Hyperlinks (High contrast with strong hover transitions) */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {(siteContent.footer?.legalLinks || []).map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="text-xs text-slate-600 hover:text-[#082567] hover:underline font-bold transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}