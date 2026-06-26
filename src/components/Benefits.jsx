import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, ShieldAlert, BarChart3 } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export default function Benefits() {
  // Mapping custom presentation icons to complement the content sections dynamically
  const icons = [Zap, ShieldAlert, BarChart3];

  return (
    <section className="w-full bg-white py-20 px-6 border-t border-slate-100 antialiased">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header Framework */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-[#082567] uppercase block">
            {siteContent.benefits?.sectionTagline || "BENEFICIOS"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {siteContent.benefits?.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
            {siteContent.benefits?.sectionSubtitle}
          </p>
        </div>

        {/* 3-Column Performance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(siteContent.benefits?.items || []).map((benefit, idx) => {
            const IconComponent = icons[idx] || CheckCircle;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative bg-[#f6f8fc]/60 hover:bg-white rounded-2xl p-6 border border-slate-200/60 hover:border-blue-200 transition-all hover:shadow-xl hover:shadow-blue-900/5"
              >
                {/* Micro Visual Decorator */}
                <div className="w-10 h-10 rounded-xl bg-[#082567]/5 text-[#082567] flex items-center justify-center transition-colors group-hover:bg-[#082567] group-hover:text-white mb-5">
                  <IconComponent size={18} />
                </div>

                <h3 className="text-base font-extrabold text-slate-800 tracking-tight mb-2">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                  {benefit.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}