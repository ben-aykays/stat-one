import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldCheck } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-medical-blue/20 rounded-full blur-[120px] opacity-50" />
      
      <div className="relative z-10 flex flex-col items-center space-y-12">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-8 bg-medical-blue/20 rounded-full blur-2xl animate-pulse" />
          <div className="bg-medical-blue p-6 rounded-3xl shadow-2xl shadow-medical-blue/40 relative">
            <Activity className="text-white w-12 h-12" />
          </div>
        </motion.div>

        {/* Brand Text */}
        <div className="text-center space-y-2">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl font-display font-black text-white tracking-tighter"
          >
            STAT ONE
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-medical-blue text-xs font-bold uppercase tracking-[0.4em]"
          >
            Urgent Care Center
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 space-y-4">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-medical-blue shadow-[0_0_10px_rgba(0,112,243,0.5)]"
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/20">
            <span>Initializing Neural Core</span>
            <span>{progress}%</span>
          </div>
        </div>

        {/* Security Badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex items-center space-x-2 text-white/10"
        >
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Secure HIPAA-Compliant Environment</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
