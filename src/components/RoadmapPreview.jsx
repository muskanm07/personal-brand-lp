import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

export default function RoadmapPreview() {
  return (
    <div className="relative w-full max-w-xl mx-auto flex justify-center items-center py-12 lg:py-6 group">
      
      {/* 1. SUBTLE BACKGROUND GLOW (Section 3 Highlight) */}
      <div className="absolute w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-blue-600/15" />

      <motion.div 
        className="relative w-full h-[460px] flex justify-center items-center"
        style={{ transformStyle: 'preserve-3d' }}
        whileHover={{ rotateY: -4, rotateX: 2, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        
        {/* ================= LEFT CARD: CONTENT STRATEGY ================= */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 w-44 bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-xl p-4 origin-right z-10 -translate-x-6 lg:-translate-x-12 rotate-y-12 scale-95"
        >
          <span className="text-[9px] font-black tracking-wider text-slate-400 uppercase">Content Strategy</span>
          <div className="mt-3 space-y-2">
            <div className="flex items-end gap-1.5 h-20 pt-4 border-b border-slate-100">
              <div className="w-full bg-slate-200 h-[30%] rounded-t-sm" />
              <div className="w-full bg-slate-200 h-[50%] rounded-t-sm" />
              <div className="w-full bg-[#082567]/30 h-[45%] rounded-t-sm" />
              <div className="w-full bg-[#082567] h-[85%] rounded-t-sm animate-pulse" />
              <div className="w-full bg-slate-200 h-[60%] rounded-t-sm" />
            </div>
            <div className="pt-1">
              <p className="text-[10px] font-bold text-slate-700">Topic Ideas</p>
              <div className="mt-1.5 space-y-1 text-[9px] text-slate-500 font-medium">
                <p className="bg-slate-50 p-1 rounded border border-slate-100">Industry Insights</p>
                <p className="bg-slate-50 p-1 rounded border border-slate-100">How-to Guides</p>
                <p className="bg-slate-50 p-1 rounded border border-slate-100">Case Studies</p>
              </div>
            </div>
          </div>
        </motion.div>


        {/* ================= CENTER CARD: MAIN DOSSIER (70% Focus) ================= */}
        <motion.div
          className="w-[290px] sm:w-[310px] bg-white rounded-2xl border border-slate-200/90 shadow-[0_25px_60px_-15px_rgba(8,37,103,0.18)] overflow-hidden z-20 relative"
        >
          {/* Top Brand Banner */}
          <div className="bg-[#082567] text-white p-4 text-center relative">
            <div className="absolute top-2 right-3 text-amber-400"><Sparkles className="w-3.5 h-3.5 fill-amber-400" /></div>
            <p className="text-[9px] font-black uppercase tracking-widest text-blue-200">Your Personal Brand</p>
            <h4 className="text-sm font-black tracking-tight mt-0.5">ROADMAP DOSSIER</h4>
            <div className="mt-2 inline-block bg-white/10 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Stage 3: Established
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Circular Progress Gauge */}
            <div className="flex flex-col items-center py-2 border-b border-slate-100">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <motion.path 
                    initial={{ strokeDasharray: "0, 100" }}
                    animate={{ strokeDasharray: "72, 100" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-[#082567]" strokeWidth="3.2" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-xl font-black text-slate-800 block leading-none">72%</span>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tight">Strength</span>
                </div>
              </div>

              {/* Status List */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-4 w-full text-[10px] font-bold text-slate-600">
                <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Clear Positioning</div>
                <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Consistent Content</div>
                <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Growing Audience</div>
                <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Monetization Ready</div>
              </div>
            </div>

            {/* Next Milestone Execution Steps */}
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Your Next Steps</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <div className="bg-blue-50 text-[#082567] rounded-md text-xs font-black w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-slate-800">Build Authority</h5>
                    <p className="text-[9px] text-slate-400 font-medium">Become the go-to expert in your custom industry niche.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <div className="bg-blue-50 text-[#082567] rounded-md text-xs font-black w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-slate-800">Expand Reach</h5>
                    <p className="text-[9px] text-slate-400 font-medium">Get your personal message in front of more validated decision makers.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>


        {/* ================= RIGHT CARD: GROWTH TIMELINE ================= */}
        <motion.div
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 w-44 bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-xl p-4 origin-left z-10 translate-x-6 lg:[transform:translateX(3rem)_rotateY(-12deg)_scale(0.95)]"
        >
          <span className="text-[9px] font-black tracking-wider text-slate-400 uppercase">Growth Timeline</span>
          <p className="text-[11px] font-bold text-slate-700 mt-0.5 mb-3">30 Day Action Plan</p>
          
          <div className="space-y-3 relative before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
            {[
              { wk: "Week 1", title: "Foundation" },
              { wk: "Week 2", title: "Content Creation" },
              { wk: "Week 3", title: "Audience Growth" },
              { wk: "Week 4", title: "Monetization" }
            ].map((step, idx) => (
              <div key={idx} className="flex items-center gap-3 relative z-10">
                <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#082567] flex items-center justify-center">
                  <div className="w-1 h-1 bg-[#082567] rounded-full" />
                </div>
                <div>
                  <p className="text-[8px] font-black uppercase text-[#082567] leading-none">{step.wk}</p>
                  <p className="text-[10px] font-bold text-slate-600 mt-0.5">{step.title}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}