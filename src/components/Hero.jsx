import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Timer, ShieldCheck, Users } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import RoadmapPreview from './RoadmapPreview';
import LeadForm from './LeadForm';

export default function Hero() {
  return (
    <section className="relative w-full bg-[#f6f8fc] pt-12 pb-20 px-4 md:px-8 overflow-hidden antialiased flex flex-col items-center">
      
      {/* Background Subtle Grid & Lighting Elements */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* 1. TOP SECTION: FULL WIDTH HEADLINE STACK */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center mb-12 mt-4">
        
        {/* Prequalification Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#082567] tracking-wide mb-5"
        >
          <Sparkles size={13} className="text-[#082567] animate-pulse" />
          <span>{siteContent.hero.badge}</span>
        </motion.div>

        {/* The Headline (Prevents text from getting squished or cut off like in your screenshot) */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-slate-900 leading-[1.2] tracking-tight max-w-4xl"
        >
          {siteContent.hero.title}{' '}
          <span className="block text-[#082567] mt-2 bg-gradient-to-r from-[#082567] via-blue-800 to-[#082567] bg-clip-text text-transparent">
            {siteContent.hero.highlight}
          </span>
        </motion.h1>

        {/* Sub-description paragraph */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-5 text-sm sm:text-base md:text-lg text-slate-500 max-w-3xl font-medium leading-relaxed"
        >
          {siteContent.hero.description}
        </motion.p>
      </div>

      {/* 2. MAIN SPLIT GRID: ROADMAP VISUAL (LEFT) & CONVERSION FORM (RIGHT) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center xl:items-start px-2">
        
        {/* LEFT COMPONENT: The Interactive 3-Card Dossier Mockup */}
        <div className="lg:col-span-7 w-full flex justify-center order-2 lg:order-1 lg:pt-6">
          <div className="w-full max-w-lg lg:max-w-none">
            <RoadmapPreview />
          </div>
        </div>

        {/* RIGHT COMPONENT: The Form Container */}
        <div className="lg:col-span-5 w-full flex justify-center order-1 lg:order-2">
          <LeadForm />
        </div>

      </div>

    </section>
  );
}