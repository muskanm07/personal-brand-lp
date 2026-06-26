import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { siteContent } from '../data/siteContent'; // Adjust path if needed

export default function Navbar() {
  return (
    <header className="w-full bg-gradient-to-r from-[#082567] via-[#0b3b94] to-[#082567] border-b border-white/10 relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-white text-center md:text-left">

        {/* Left Side: Brand Logo */}
        <div className="text-xl font-black tracking-wider uppercase flex items-center gap-2">
          <div className="bg-white text-[#082567] rounded px-1.5 py-0.5 text-xs font-black shadow-sm">
            O
          </div>
          <span>{siteContent.topBar.left || siteContent.company}</span>
        </div>

        {/* Center Side: Premium Value Message */}
        <p className="text-xs md:text-sm font-medium max-w-xl opacity-95 leading-relaxed">
          {siteContent.topBar.center}
        </p>

        {/* Right Side: Micro Social Proof Badge */}
        <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-sm text-xs font-semibold">
          <Sparkles size={14} className="text-amber-400 fill-amber-400" />
          <span>{siteContent.topBar.right}</span>
        </div>

      </div>
    </header>
  );
}