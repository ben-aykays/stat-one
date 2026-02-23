import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  ShieldCheck,
  UserRoundCheck,
  ArrowRight,
  Star,
  Activity,
  Zap,
  Stethoscope,
  FlaskConical,
  ClipboardCheck,
  BriefcaseMedical,
  Loader2,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Heart,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import heroClinicImage from '@/Assets/images/doctor.jpg';
import patientAllergicImage from '@/Assets/images/allergic.jpg';
import patientInjuryImage from '@/Assets/images/injury.jpg';
import patientEmergencyImage from '@/Assets/images/emergency.jpg';
import patientDoctorImage from '@/Assets/images/stat one.jpg';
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

const patientImages = [
  patientDoctorImage,
  patientAllergicImage,
  patientInjuryImage,
  patientEmergencyImage,
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [waitTime, setWaitTime] = useState(12);
  const [sliderValue, setSliderValue] = useState(50);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTime(prev => Math.max(8, Math.min(25, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleCheckIn = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      navigate('/appointment');
    }, 800);
  };

  return (
    <div className="overflow-hidden page-shell">
      {/* Hero Section - Split Screen */}
      <section className="relative min-h-screen flex items-center pt-28 md:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 relative z-10"
            >
              <div className="inline-flex items-center space-x-3 bg-medical-blue/10 text-medical-blue px-4 py-2 rounded-full text-sm font-bold border border-medical-blue/20">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medical-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-medical-blue"></span>
                </span>
                <span>Live Wait Time: <span className="text-navy">{waitTime} Minutes</span></span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-display font-extrabold text-navy leading-[0.9] tracking-tighter">
                Expert Care. <br />
                <span className="text-medical-blue">Zero Wait.</span>
              </h1>
              
              <p className="text-xl text-navy/70 max-w-lg leading-relaxed font-medium">
                Stat One is the modern alternative to the ER. Board-certified physicians, state-of-the-art tech, and a patient-first philosophy.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckIn}
                  disabled={isLoading}
                  className="btn-primary flex items-center justify-center space-x-3 group"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <span>Check-In Now</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
                <Link to="/services" className="btn-outline flex items-center justify-center">
                  Explore Services
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-8 border-t border-navy/5">
                <div className="flex -space-x-3">
                  {patientImages.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      className="w-12 h-12 rounded-full border-4 border-slate-white shadow-sm"
                      alt="Patient"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-navy/60 text-sm font-bold uppercase tracking-widest">4.9/5 Patient Satisfaction</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-medical-blue/5 rounded-5xl blur-3xl" />
              <div className="relative glass-card p-4 rounded-5xl shadow-2xl border border-white/50">
                <img
                  src={heroClinicImage}
                  alt="Stat One Urgent Care Clinic"
                  className="rounded-4xl w-full aspect-square object-cover shadow-inner"
                />
                <div className="absolute -bottom-10 -right-10 glass-dark p-8 rounded-3xl shadow-2xl max-w-[280px] hidden md:block">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-medical-blue p-3 rounded-2xl shadow-lg shadow-medical-blue/30 relative">
                      <div className="absolute inset-0 bg-white rounded-2xl animate-pulse-glow opacity-20" />
                      <ShieldCheck className="text-white w-6 h-6 relative z-10" />
                    </div>
                    <span className="font-bold text-white text-lg">Fully Certified</span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Our facility is accredited by the UCA and staffed by board-certified emergency physicians.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <section className="py-24 bg-slate-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12"
          >
            {[
              { step: "01", title: "Check-In Online", desc: "Reserve your spot from home and receive live updates on your wait time.", icon: Clock },
              { step: "02", title: "Swift Triage", desc: "Our staff will get you into an exam room in minutes, not hours.", icon: Activity },
              { step: "03", title: "Expert Care", desc: "See a board-certified physician and get your diagnostics done on-site.", icon: Stethoscope }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="relative p-10 glass-card rounded-4xl border-navy/5 hover-glow"
              >
                <div className="text-6xl font-display font-black text-medical-blue/10 absolute top-6 right-8">
                  {item.step}
                </div>
                <div className="bg-medical-blue/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                  <item.icon className="text-medical-blue w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">{item.title}</h3>
                <p className="text-navy/60 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Life-Saving vs. Urgent Comparison Slider */}
      <section className="py-32 bg-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">ER or Urgent Care?</h2>
            <p className="text-white/60 text-lg font-medium">Use the slider below to understand where you should go based on your symptoms.</p>
          </div>

          <div className="relative glass p-12 rounded-5xl border-white/10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className={`space-y-8 transition-opacity duration-500 ${sliderValue > 50 ? 'opacity-30' : 'opacity-100'}`}>
                <div className="inline-flex items-center space-x-2 bg-medical-blue/20 text-medical-blue px-4 py-2 rounded-full text-sm font-bold">
                  <Zap className="w-4 h-4" />
                  <span>Stat One Urgent Care</span>
                </div>
                <h3 className="text-4xl font-display font-bold">Non-Life Threatening</h3>
                <ul className="space-y-4">
                  {["Fever & Flu", "Minor Fractures", "Cuts & Stitches", "Ear Infections", "Allergic Reactions"].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 text-white/70">
                      <CheckCircle2 className="text-medical-blue w-5 h-5" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <p className="text-2xl font-bold text-medical-blue">Wait: ~15 Mins</p>
                  <p className="text-white/40 text-sm">Average Cost: $150 - $300</p>
                </div>
              </div>

              <div className={`space-y-8 transition-opacity duration-500 ${sliderValue < 50 ? 'opacity-30' : 'opacity-100'}`}>
                <div className="inline-flex items-center space-x-2 bg-red-500/20 text-red-500 px-4 py-2 rounded-full text-sm font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Emergency Room</span>
                </div>
                <h3 className="text-4xl font-display font-bold">Life Threatening</h3>
                <ul className="space-y-4">
                  {["Chest Pain", "Severe Trauma", "Difficulty Breathing", "Loss of Consciousness", "Severe Bleeding"].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 text-white/70">
                      <CheckCircle2 className="text-red-500 w-5 h-5" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <p className="text-2xl font-bold text-red-500">Wait: ~4-8 Hours</p>
                  <p className="text-white/40 text-sm">Average Cost: $2,500+</p>
                </div>
              </div>
            </div>

            <div className="mt-16 relative">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderValue} 
                onChange={(e) => setSliderValue(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-medical-blue"
              />
              <div className="flex justify-between mt-4 text-xs font-bold uppercase tracking-widest text-white/20">
                <span>Urgent Care Case</span>
                <span>Emergency Case</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SymptomChecker />

      {/* Patient Success Stories */}
      <section className="py-32 bg-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <Activity className="w-full h-full text-medical-blue" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Patient Success Stories</h2>
            <p className="text-white/60 text-lg font-medium">Don't just take our word for it. Hear from those who experienced the Stat One difference.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "Parent",
                text: "When my daughter spiked a 104 fever at 9 PM, I was terrified of the ER wait. Stat One had us in a room in 10 minutes. The pediatric care was exceptional.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Athlete",
                text: "Suspected a fracture during my evening run. Had an X-ray, diagnosis, and was fitted with a brace all within 45 minutes. Unbelievable efficiency.",
                rating: 5
              },
              {
                name: "Elena Rodriguez",
                role: "Business Owner",
                text: "The concierge experience is real. No clipboards, no cold waiting rooms. Just expert doctors and a team that actually respects your time.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-4xl border-white/10 flex flex-col"
              >
                <div className="flex text-amber-400 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-white/80 text-lg font-medium leading-relaxed mb-8 flex-grow italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-medical-blue/20 flex items-center justify-center text-medical-blue font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-bold">{testimonial.name}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest font-bold">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Stat One Difference - Long Form PAS Content */}
      <section className="py-32 bg-slate-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <motion.div 
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="space-y-12"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-navy">
                  The Problem with <br />
                  <span className="text-medical-blue">Traditional ERs.</span>
                </h2>
                <div className="prose prose-lg max-w-none text-navy/70 leading-relaxed space-y-4">
                  <p>
                    ER care is built for life‑threatening emergencies, not everyday crises like fevers, cuts, and falls. For most people, it means long drives, long waits, and big surprise bills.
                  </p>
                  <p>
                    Stat One fills that gap. We handle urgent but non‑life‑threatening issues with fast check‑in, short waits, and clear pricing—so you get treated in minutes, not hours.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-8">
                <div className="glass-card p-8 rounded-3xl border-navy/5">
                  <TrendingUp className="text-medical-blue w-10 h-10 mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-navy">90% Lower Cost</h3>
                  <p className="text-navy/60 text-sm">Average urgent care visits cost a fraction of an ER co-pay.</p>
                </div>
                <div className="glass-card p-8 rounded-3xl border-navy/5">
                  <Clock className="text-medical-blue w-10 h-10 mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-navy">15 Min Wait</h3>
                  <p className="text-navy/60 text-sm">Our streamlined triage ensures you see a doctor almost immediately.</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="space-y-12"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-navy">
                  The Stat One <br />
                  <span className="text-medical-blue">Solution.</span>
                </h2>
                <div className="prose prose-lg max-w-none text-navy/70 leading-relaxed space-y-4">
                  <p>
                    Stat One combines hospital‑grade diagnostics with the speed of urgent care. Digital X‑rays, lab work, and monitoring are all on‑site.
                  </p>
                  <p>
                    You are seen by board‑certified clinicians who know your time matters. From kids to workers, we focus on fast answers, clear plans, and smooth follow‑up with your regular doctors.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-medical-blue/10 p-4 rounded-2xl">
                    <Users className="text-medical-blue w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">50k+</p>
                    <p className="text-navy/40 text-xs font-bold uppercase tracking-widest">Patients Treated</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-medical-blue/10 p-4 rounded-2xl">
                    <Heart className="text-medical-blue w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">98%</p>
                    <p className="text-navy/40 text-xs font-bold uppercase tracking-widest">Referral Rate</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Symptom Checker Preview Grid - Bento Box Style */}
      <section className="py-32 bg-slate-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-navy">Interactive Symptom Guide</h2>
              <p className="text-lg text-navy/60">Not sure if you need urgent care? Explore our bento-style symptom guide for common conditions we treat every day.</p>
            </div>
            <Link to="/services" className="group flex items-center space-x-2 text-medical-blue font-bold text-lg">
              <span>View All 15+ Services</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(0,1fr)]"
          >
            {SERVICES.slice(0, 8).map((service, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, rotate: idx % 2 === 0 ? 1 : -1 }}
                className={`
                  group h-full flex flex-col p-8 rounded-4xl border border-navy/5 transition-all duration-500 hover-glow
                  ${idx === 0 ? 'md:col-span-2 bg-medical-blue text-white' : 'bg-white'}
                `}
              >
                <div className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110
                  ${idx === 0 ? 'bg-white/20' : 'bg-medical-blue/10'}
                `}>
                  <service.icon className={`w-8 h-8 ${idx === 0 ? 'text-white' : 'text-medical-blue'}`} />
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${idx === 0 ? 'text-white' : 'text-navy'}`}>{service.title}</h3>
                <p className={`text-sm leading-relaxed mb-4 ${idx === 0 ? 'text-white/80' : 'text-navy/60'} ${idx === 0 ? '' : 'line-clamp-3'}`}>{service.description}</p>
                <ul className="space-y-2 mt-auto">
                  {service.details.slice(0, 3).map((detail, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider opacity-70">
                      <div className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-white' : 'bg-medical-blue'}`} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 border-y border-navy/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-center font-display font-black text-2xl tracking-tighter">UCA ACCREDITED</div>
            <div className="text-center font-display font-black text-2xl tracking-tighter">HIPAA COMPLIANT</div>
            <div className="text-center font-display font-black text-2xl tracking-tighter">CLIA CERTIFIED</div>
            <div className="text-center font-display font-black text-2xl tracking-tighter">BOARD CERTIFIED</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-5xl p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-medical-blue/20 to-transparent pointer-events-none" />
            
            <motion.div 
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="relative z-10 max-w-3xl mx-auto space-y-10"
            >
              <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-display font-extrabold leading-none tracking-tighter">
                Stop Waiting. <br />
                Start Healing.
              </motion.h2>
              <motion.p variants={itemVariants} className="text-xl text-white/70 leading-relaxed">
                Your health can't wait for an ER opening. Join the thousands of patients who choose Stat One for expert, immediate care.
              </motion.p>
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckIn}
                  className="bg-medical-blue text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-600 transition-all shadow-xl shadow-medical-blue/30"
                >
                  Check-In Online Now
                </motion.button>
                <Link to="/contact" className="glass border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                  Find Our Location
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
