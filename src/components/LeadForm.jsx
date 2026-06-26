import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2, CheckCircle2, Shield } from 'lucide-react';
import { siteContent } from '../data/siteContent'; // Imports your central configuration file

export default function LeadForm() {
  const [step, setStep] = useState(1); // 1: Form, 2: Loading, 3: Success
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    businessName: '',
    currentStage: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Required';
    if (!formData.businessName.trim()) newErrors.businessName = 'Required';
    if (!formData.currentStage) newErrors.currentStage = 'Select an option';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid corporate email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStep(2);
    
    setTimeout(() => {
      setStep(3);
    }, 2500);
  };

  return (
    <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-[#082567] via-blue-400 to-indigo-900 shadow-2xl shadow-blue-900/10 w-full max-w-md mx-auto">
      <div className="bg-white rounded-[22px] p-6 sm:p-8 relative overflow-hidden h-full min-h-[490px] flex flex-col justify-between">
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="form-fields"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col justify-between h-full flex-1"
            >
              {/* Header Copy Block — Now pulling directly from configuration */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">
                  {siteContent.form.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  {siteContent.form.subtitle || "Responde unas breves preguntas para generar tu plan a medida."}
                </p>
              </div>

              {/* Form Input Architecture */}
              <form onSubmit={handleSubmit} className="space-y-3.5 flex-1">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder={siteContent.form.placeholders?.firstName || "Nombre"}
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className={`w-full bg-slate-50 border text-sm rounded-xl px-4 py-3 text-slate-800 focus:outline-none transition-all ${errors.firstName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#082567] focus:bg-white'}`}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder={siteContent.form.placeholders?.lastName || "Apellido"}
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className={`w-full bg-slate-50 border text-sm rounded-xl px-4 py-3 text-slate-800 focus:outline-none transition-all ${errors.lastName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#082567] focus:bg-white'}`}
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="email"
                    placeholder={siteContent.form.placeholders?.email || "Correo Electrónico"}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className={`w-full bg-slate-50 border text-sm rounded-xl px-4 py-3 text-slate-800 focus:outline-none transition-all ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#082567] focus:bg-white'}`}
                  />
                </div>

                <div>
                  <input
                    type="text"
                    placeholder={siteContent.form.placeholders?.businessName || "Nombre de tu Empresa / Negocio"}
                    value={formData.businessName}
                    onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                    className={`w-full bg-slate-50 border text-sm rounded-xl px-4 py-3 text-slate-800 focus:outline-none transition-all ${errors.businessName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#082567] focus:bg-white'}`}
                  />
                </div>

                <div>
                  <select
                    value={formData.currentStage}
                    onChange={(e) => setFormData({...formData, currentStage: e.target.value})}
                    className={`w-full bg-slate-50 border text-sm rounded-xl px-4 py-3 text-slate-700 focus:outline-none appearance-none transition-all cursor-pointer ${errors.currentStage ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#082567] focus:bg-white'}`}
                  >
                    <option value="" disabled>
                      {siteContent.form.placeholders?.selectPlaceholder || "Rango de Facturación Mensual"}
                    </option>
                    {(siteContent.form.revenueRanges || [
                      { value: "0-5k", label: "€0 - €5,000 / mes" },
                      { value: "5k-20k", label: "€5,000 - €20,000 / mes" },
                      { value: "20k-50k", label: "€20,000 - €50,000 / mes" },
                      { value: "50k+", label: "Más de €50,000 / mes" }
                    ]).map((range, index) => (
                      <option key={index} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                </div>

                {/* Submitting Trigger Action Button */}
                <button
                  type="submit"
                  className="w-full bg-[#082567] hover:bg-[#061c4d] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex justify-center items-center gap-2 group text-sm font-sans tracking-wide uppercase mt-4"
                >
                  <span>{siteContent.form.submitBtn || siteContent.hero.button}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>

              {/* Secure Baseline Footer Badge */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-medium pt-4 border-t border-slate-100 mt-4">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>{siteContent.form.trustFooter || "100% Gratis • Sin tarjetas de crédito"}</span>
              </div>
            </motion.div>
          )}

          {/* STEP 2: EDITABLE LOADING STATE SCREEN */}
          {step === 2 && (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center my-auto py-12 flex-1"
            >
              <Loader2 className="w-10 h-10 text-[#082567] animate-spin mb-4" />
              <h4 className="text-lg font-bold text-slate-800">
                {siteContent.form.loadingText || "Analizando Perfil de Marca..."}
              </h4>
            </motion.div>
          )}

          {/* STEP 3: EDITABLE SUCCESS STATE SCREEN */}
          {step === 3 && (
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center my-auto py-12 flex-1"
            >
              <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-slate-900">
                {siteContent.form.successTitle || "¡Hoja de Ruta Lista!"}
              </h4>
              <p className="text-sm text-slate-500 max-w-[280px] mt-2 leading-relaxed font-medium">
                {siteContent.form.successDesc || "Tu diagnóstico personalizado ha sido enviado correctamente."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}