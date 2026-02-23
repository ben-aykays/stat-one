import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../constants';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  FlaskConical,
  Activity,
  ChevronRight,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import diagnosticsImage from '@/Assets/images/diagnostic.jpg';
import SymptomChecker from '../components/SymptomChecker';

const containerVariants = {
  initial: { opacity: 0 },
  whileInView: { 
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const ServiceCard = ({ service, index }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Uniform card size across grid
  const gridSpan = '';

  return (
    <motion.div
      layout
      variants={itemVariants}
      className={`group relative glass-card rounded-4xl border-navy/5 overflow-hidden transition-all duration-500 h-[340px] md:h-[320px] ${gridSpan} ${isExpanded ? 'z-20 ring-4 ring-medical-blue/20 shadow-2xl scale-[1.02]' : 'z-10 hover:scale-[1.01]'}`}
    >
      {/* Background Glow when expanded */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-medical-blue/5 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="p-5 md:p-6 h-full flex flex-col relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${isExpanded ? 'bg-medical-blue text-white shadow-xl shadow-medical-blue/40 scale-110' : 'bg-medical-blue/10 text-medical-blue group-hover:scale-110'}`}>
            <service.icon className="w-8 h-8" />
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-navy/20">
            Unit {String(index + 1).padStart(2, '0')}
          </div>
        </div>
        
        <h3 className="text-2xl font-display font-black mb-2 text-navy tracking-tight">{service.title}</h3>
        <p className={`text-navy/60 leading-relaxed mb-3 font-medium transition-all duration-500 ${isExpanded ? '' : 'line-clamp-2'}`}>
          {service.description}
        </p>

        <div className="mt-auto">
          <AnimatePresence mode="wait">
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                className="overflow-y-auto max-h-64 pr-1"
              >
                <div className="pt-8 border-t border-navy/5 space-y-6 mb-8">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-medical-blue">Clinical Capabilities</h4>
                    <span className="text-[10px] font-bold text-navy/20 uppercase">v4.2 Protocol</span>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {service.details.map((detail: string, i: number) => (
                      <motion.li 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={i} 
                        className="flex items-center space-x-3 text-navy/70 text-sm font-medium"
                      >
                        <div className="w-1.5 h-1.5 bg-medical-blue rounded-full shrink-0" />
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="bg-medical-blue/5 p-4 rounded-2xl border border-medical-blue/10">
                    <p className="text-[10px] text-medical-blue font-black uppercase tracking-widest flex items-center">
                      <ShieldCheck className="w-3 h-3 mr-2" />
                      Hospital-Grade Triage Standards
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center space-x-2 text-medical-blue font-black text-xs uppercase tracking-widest group/btn py-2"
            >
              <span>{isExpanded ? 'Collapse Details' : 'Read More'}</span>
              <ChevronRight className={`w-4 h-4 transition-transform duration-500 ${isExpanded ? 'rotate-90' : 'group-hover/btn:translate-x-1'}`} />
            </button>
            <Link 
              to="/appointment" 
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${isExpanded ? 'bg-medical-blue text-white shadow-lg shadow-medical-blue/30' : 'bg-navy/5 text-navy hover:bg-medical-blue hover:text-white'}`}
            >
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <div className="pt-32 pb-24 page-shell mesh-gradient min-h-screen">
      {/* Header */}
      <section className="mb-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center space-x-2 bg-medical-blue/10 text-medical-blue px-4 py-2 rounded-full text-sm font-bold mb-6"
            >
              <Activity className="w-4 h-4" />
              <span>Clinical Excellence Catalog</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display font-extrabold text-navy mb-8 leading-[0.9] tracking-tighter"
            >
              Specialized <br />
              <span className="text-medical-blue">Care Units.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-navy/60 leading-relaxed font-medium"
            >
              Stat One operates 15+ specialized clinical departments, each equipped with hospital-grade technology and staffed by board-certified emergency specialists.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto"
        >
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </motion.div>
      </section>

      {/* Diagnostic Capabilities */}
      <section className="py-32 mt-32 bg-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <Activity className="w-full h-full text-medical-blue" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
                Hospital-Grade <br />
                <span className="text-medical-blue">Diagnostics.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Digital X-Ray Suite", desc: "High-frequency imaging for instant fracture and internal diagnosis.", icon: Zap },
                  { title: "Full-Service Lab", desc: "On-site blood work, toxicology, and rapid infectious disease testing.", icon: FlaskConical },
                  { title: "Cardiac Monitoring", desc: "Advanced EKG and telemetry for immediate cardiovascular assessment.", icon: Activity }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6 group">
                    <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-medical-blue/20 transition-colors">
                      <item.icon className="text-medical-blue w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-medical-blue/20 rounded-5xl blur-3xl animate-pulse" />
              <div className="relative glass p-4 rounded-5xl border-white/10">
                <img
                  src={diagnosticsImage}
                  alt="On-site diagnostics at Stat One"
                  className="rounded-4xl w-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SymptomChecker />

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-24 rounded-5xl border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-medical-blue/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <h2 className="text-4xl md:text-7xl font-display font-extrabold text-white mb-8 tracking-tighter">Ready to be seen?</h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-medium">
              Our clinical units are standing by. Online check-in is available 24/7 for immediate triage.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/appointment" className="btn-primary text-xl px-12 py-6">
                Check-In Now
              </Link>
              <Link to="/contact" className="glass border-white/20 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                Find Location
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
