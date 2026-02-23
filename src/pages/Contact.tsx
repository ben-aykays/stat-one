import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Send,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Activity,
  ExternalLink,
} from 'lucide-react';
import contactClinicImage from '@/Assets/images/clinic.jpg';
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

export default function Contact() {
  const hours = [
    { day: 'Monday', time: '8:00 AM - 8:00 PM', current: true },
    { day: 'Tuesday', time: '8:00 AM - 8:00 PM' },
    { day: 'Wednesday', time: '8:00 AM - 8:00 PM' },
    { day: 'Thursday', time: '8:00 AM - 8:00 PM' },
    { day: 'Friday', time: '8:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '9:00 AM - 5:00 PM' },
    { day: 'Sunday', time: '9:00 AM - 5:00 PM' },
  ];

  return (
    <div className="pt-32 pb-24 page-shell mesh-gradient min-h-screen">
      {/* Header */}
      <section className="mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center space-x-2 bg-medical-blue/10 text-medical-blue px-4 py-2 rounded-full text-sm font-bold mb-6"
            >
              <MapPin className="w-4 h-4" />
              <span>Global Clinical Network</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display font-extrabold text-navy mb-8 leading-[0.9] tracking-tighter"
            >
              Always <br />
              <span className="text-medical-blue">Within Reach.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-navy/60 leading-relaxed font-medium"
            >
              Stat One operates a network of high-acuity urgent care centers. Our flagship facility is equipped for immediate triage and advanced diagnostics.
            </motion.p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Contact Info & Map */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div 
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-8 items-stretch"
            >
              <motion.div variants={itemVariants} className="glass-card p-10 rounded-4xl border-navy/5 group hover-glow h-full flex flex-col">
                <div className="bg-medical-blue w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-medical-blue/30 group-hover:scale-110 transition-transform">
                  <Phone className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-navy mb-4">Clinical Line</h3>
                <p className="text-navy/50 mb-8 font-medium">Direct access to our board-certified triage specialists.</p>
                <a href="tel:5551234567" className="mt-auto text-3xl font-display font-black text-medical-blue hover:tracking-wider transition-all">
                  (555) 123-4567
                </a>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-10 rounded-4xl border-navy/5 group hover-glow h-full flex flex-col">
                <div className="bg-medical-blue w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-medical-blue/30 group-hover:scale-110 transition-transform">
                  <Mail className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-navy mb-4">Patient Portal</h3>
                <p className="text-navy/50 mb-8 font-medium">Encrypted communication for non-urgent clinical queries.</p>
                <a href="mailto:care@statone.com" className="mt-auto text-2xl font-display font-black text-medical-blue hover:tracking-wider transition-all">
                  care@statone.com
                </a>
              </motion.div>
            </motion.div>

            {/* Dark Mode Map Style Placeholder */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-medical-blue/20 rounded-[60px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative glass-dark rounded-[60px] overflow-hidden border-white/5 shadow-2xl h-[550px]">
                <iframe
                  title="Stat One Urgent Care Location"
                  src="https://www.google.com/maps?q=123+Medical+Plaza+Health+City&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-navy/90 to-transparent">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-medical-blue p-4 rounded-2xl shadow-[0_0_30px_rgba(0,112,243,0.6)]">
                        <MapPin className="text-white w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-display font-black text-white tracking-tight">
                          123 Medical Plaza
                        </h4>
                        <p className="text-white/50 font-bold uppercase tracking-[0.25em] text-[10px]">
                          Suite 400, Health City, HC 90210
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://www.google.com/maps?q=123+Medical+Plaza+Health+City"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary px-10 py-4 text-sm inline-flex items-center space-x-3"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Open in Maps</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form & Hours */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark p-12 rounded-[50px] border-white/5 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-medical-blue/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
              <h3 className="text-3xl font-display font-black text-white mb-10 flex items-center space-x-4 relative z-10">
                <MessageSquare className="text-medical-blue w-8 h-8" />
                <span>Secure Message</span>
              </h3>
              <form className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4">Full Name</label>
                  <input type="text" className="w-full px-8 py-5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-medical-blue/40 text-white font-medium placeholder:text-white/10 transition-all" placeholder="Jane Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4">Email Address</label>
                  <input type="email" className="w-full px-8 py-5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-medical-blue/40 text-white font-medium placeholder:text-white/10 transition-all" placeholder="jane@example.com" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4">Message</label>
                  <textarea rows={4} className="w-full px-8 py-5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-medical-blue/40 text-white font-medium resize-none placeholder:text-white/10 transition-all" placeholder="How can we help you today?"></textarea>
                </div>
                <button className="btn-primary w-full py-6 text-xl flex items-center justify-center space-x-4">
                  <span>Send Encrypted Message</span>
                  <Send className="w-6 h-6" />
                </button>
              </form>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-12 rounded-[50px] border-navy/10 text-navy relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-medical-blue/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
              <h3 className="text-3xl font-display font-black mb-10 flex items-center space-x-4 relative z-10">
                <Clock className="text-medical-blue w-8 h-8" />
                <span className="text-navy">Unit Hours</span>
              </h3>
              <div className="space-y-5 relative z-10">
                {hours.map((h, i) => (
                  <div
                    key={i}
                    className={`flex justify-between items-center p-4 rounded-2xl transition-all duration-500 ${
                      h.current
                        ? 'bg-medical-blue/20 border border-medical-blue/30 shadow-[0_0_30px_rgba(0,112,243,0.2)]'
                        : 'bg-white/40 hover:bg-white/60 border border-white/80'
                    }`}
                  >
                    <span className={`font-bold text-lg ${h.current ? 'text-white' : 'text-navy/60'}`}>{h.day}</span>
                    <span className={`font-black tracking-tighter ${h.current ? 'text-white' : 'text-navy/40'}`}>{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 pt-12 border-t border-white/10 flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-4">
                  {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white text-medical-blue border border-medical-blue/20 shadow-sm hover:bg-medical-blue hover:text-white transition-all group"
                    >
                      <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </a>
                  ))}
                </div>
                <div className="flex items-center space-x-3 text-medical-blue font-black text-xs uppercase tracking-[0.3em]">
                  <div className="w-2 h-2 bg-medical-blue rounded-full animate-ping" />
                  <span>Live Now</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 rounded-[60px] border-navy/10"
        >
          <div className="grid md:grid-cols-3 gap-12 items-stretch">
            <div className="space-y-4 flex flex-col h-full">
              <div className="bg-medical-blue/20 w-12 h-12 rounded-xl flex items-center justify-center text-medical-blue">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-display font-bold text-navy">Parking Information</h4>
              <p className="text-navy/50 leading-relaxed">
                Free designated patient parking is available directly in front of the main entrance. We also offer priority parking for patients with limited mobility.
              </p>
            </div>
            <div className="space-y-4 flex flex-col h-full">
              <div className="bg-medical-blue/20 w-12 h-12 rounded-xl flex items-center justify-center text-medical-blue">
                <Activity className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-display font-bold text-navy">Public Transit</h4>
              <p className="text-navy/50 leading-relaxed">
                The Health City Transit Hub is located just two blocks north of our facility. Bus lines 42 and 108 stop directly at the Medical Plaza entrance.
              </p>
            </div>
            <div className="space-y-4 flex flex-col h-full">
              <div className="bg-medical-blue/20 w-12 h-12 rounded-xl flex items-center justify-center text-medical-blue">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-display font-bold text-navy">Accessibility</h4>
              <p className="text-navy/50 leading-relaxed">
                Our facility is fully ADA compliant with ramp access, automatic doors, and spacious clinical rooms designed for wheelchair maneuverability.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      <SymptomChecker />
    </div>
  );
}
