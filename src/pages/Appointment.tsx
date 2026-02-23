import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Loader2,
  Stethoscope,
  Activity,
  Zap,
  FlaskConical,
  HeartPulse,
  ClipboardCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { id: 'service', title: 'Clinical Unit', icon: Stethoscope },
  { id: 'details', title: 'Patient File', icon: User },
  { id: 'confirm', title: 'Verification', icon: ShieldCheck }
];

const SERVICES = [
  { name: "General Illness", icon: Activity, wait: "12 min" },
  { name: "Minor Injury", icon: Zap, wait: "8 min" },
  { name: "Physical Exam", icon: User, wait: "15 min" },
  { name: "Lab Testing", icon: FlaskConical, wait: "5 min" },
  { name: "Pediatric Care", icon: HeartPulse, wait: "10 min" },
  { name: "Occupational Med", icon: ShieldCheck, wait: "20 min" },
];

export default function Appointment() {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    service: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    reason: ''
  });
  const navigate = useNavigate();

  const handleNext = () => setStep(s => Math.min(STEPS.length - 1, s + 1));
  const handleBack = () => setStep(s => Math.max(0, s - 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Save to localStorage for reminders
    const appointment = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
      location: "Stat One Urgent Care - Main Center"
    };
    
    const existing = JSON.parse(localStorage.getItem('stat_appointments') || '[]');
    localStorage.setItem('stat_appointments', JSON.stringify([...existing, appointment]));
    
    // Dispatch event for reminder component
    window.dispatchEvent(new CustomEvent('appointment_updated'));
    
    setIsSubmitting(false);
    setStep(3); // Success step
  };

  return (
    <div className="min-h-screen pt-32 pb-24 page-shell mesh-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <Activity className="w-full h-full text-medical-blue" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Progress Tracker */}
        <div className="mb-16 flex justify-between items-center px-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center space-y-3">
                <motion.div 
                  initial={false}
                  animate={{ 
                    backgroundColor: step >= i ? '#0070F3' : 'rgba(255,255,255,0.1)',
                    scale: step === i ? 1.2 : 1,
                    boxShadow: step === i ? '0 0 30px rgba(0,112,243,0.4)' : 'none'
                  }}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 text-white border border-white/10`}
                >
                  <s.icon className={`w-6 h-6 ${step >= i ? 'text-white' : 'text-white/40'}`} />
                </motion.div>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${step >= i ? 'text-navy' : 'text-navy/20'}`}>{s.title}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-grow h-px mx-6 bg-white/10 relative overflow-hidden">
                  <motion.div 
                    initial={{ width: '0%' }}
                    animate={{ width: step > i ? '100%' : '0%' }}
                    className="absolute inset-0 bg-medical-blue"
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Form Container */}
        <div className="glass-dark rounded-[40px] p-8 md:p-16 border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-medical-blue/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
          
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12"
              >
                <div className="text-center">
                  <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4 tracking-tighter">Clinical Unit Triage</h2>
                  <p className="text-white/40 font-medium text-lg">Select the department that best matches your symptoms.</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SERVICES.map((s) => (
                    <motion.button
                      key={s.name}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setFormData({ ...formData, service: s.name });
                        handleNext();
                      }}
                      className={`p-6 rounded-3xl text-left transition-all border group relative overflow-hidden ${formData.service === s.name ? 'border-medical-blue bg-medical-blue/20' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-xl ${formData.service === s.name ? 'bg-medical-blue text-white' : 'bg-white/10 text-white/60'}`}>
                          <s.icon className="w-5 h-5" />
                        </div>
                        <div className="flex items-center space-x-1 text-[10px] font-bold uppercase tracking-widest text-medical-blue">
                          <Clock className="w-3 h-3" />
                          <span>{s.wait}</span>
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-lg mb-1">{s.name}</h4>
                      <p className="text-white/30 text-xs font-medium">Immediate availability in this unit.</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="text-center">
                  <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4 tracking-tighter">Patient File</h2>
                  <p className="text-white/40 font-medium text-lg">Enter the legal details for the patient seeking care.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    { label: 'First Name', key: 'firstName', placeholder: 'John' },
                    { label: 'Last Name', key: 'lastName', placeholder: 'Doe' },
                    { label: 'Email Address', key: 'email', placeholder: 'john@example.com', span: true },
                    { label: 'Phone Number', key: 'phone', placeholder: '(555) 000-0000', span: true }
                  ].map((field) => (
                    <div key={field.key} className={`space-y-3 ${field.span ? 'sm:col-span-2' : ''}`}>
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4">{field.label}</label>
                      <input 
                        type="text" 
                        value={(formData as any)[field.key]}
                        onChange={(e) => setFormData({...formData, [field.key]: e.target.value})}
                        className="w-full px-8 py-5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-medical-blue/40 text-white font-medium placeholder:text-white/10 transition-all" 
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-8">
                  <button onClick={handleBack} className="text-white/40 font-bold hover:text-white transition-colors flex items-center space-x-2">
                    <ChevronLeft className="w-5 h-5" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={handleNext} 
                    disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone} 
                    className="btn-primary px-12 py-5 text-lg"
                  >
                    Continue to Verification
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="text-center">
                  <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4 tracking-tighter">Verification</h2>
                  <p className="text-white/40 font-medium text-lg">Review your clinical check-in details.</p>
                </div>
                <div className="bg-white/5 rounded-4xl p-10 border border-white/10 space-y-8">
                  {[
                    { label: 'Clinical Unit', value: formData.service },
                    { label: 'Patient Name', value: `${formData.firstName} ${formData.lastName}` },
                    { label: 'Contact Line', value: formData.phone }
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center pb-6 border-b border-white/5 last:border-0 last:pb-0">
                      <span className="text-white/30 font-bold uppercase tracking-widest text-[10px]">{item.label}</span>
                      <span className="text-white font-bold text-xl">{item.value}</span>
                    </div>
                  ))}
                  <div className="flex items-start space-x-4 bg-medical-blue/10 p-6 rounded-3xl border border-medical-blue/20">
                    <AlertCircle className="text-medical-blue w-6 h-6 shrink-0 mt-0.5" />
                    <p className="text-sm text-white/70 font-medium leading-relaxed">
                      Stat One uses a dynamic triage system. By confirming, you are entering our live clinical queue. We will notify you via encrypted SMS when your provider is ready.
                    </p>
                  </div>
                </div>
                <div className="flex justify-between pt-8">
                  <button onClick={handleBack} className="text-white/40 font-bold hover:text-white transition-colors flex items-center space-x-2">
                    <ChevronLeft className="w-5 h-5" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={handleSubmit} 
                    disabled={isSubmitting}
                    className="btn-primary px-12 py-5 text-lg flex items-center space-x-4"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>Encrypting File...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Clinical Check-In</span>
                        <ShieldCheck className="w-6 h-6" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-12"
              >
                <div className="relative inline-block">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 bg-medical-blue rounded-full"
                  />
                  <div className="w-32 h-32 bg-medical-blue rounded-full flex items-center justify-center relative z-10 shadow-[0_0_50px_rgba(0,112,243,0.5)]">
                    <CheckCircle2 className="text-white w-16 h-16" />
                  </div>
                </div>
                <div className="space-y-6">
                  <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white tracking-tighter">Check-In Successful</h2>
                  <p className="text-2xl text-white/60 max-w-xl mx-auto font-medium leading-relaxed">
                    Patient <span className="text-white">{formData.firstName}</span> has been added to the <span className="text-medical-blue">{formData.service}</span> queue.
                  </p>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10 inline-block">
                    <p className="text-medical-blue font-black uppercase tracking-[0.3em] text-xs">Estimated Wait: 12 Minutes</p>
                  </div>
                </div>
                <div className="pt-12">
                  <button onClick={() => navigate('/')} className="btn-primary px-16 py-6 text-xl">Return to Dashboard</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pre-Visit Instructions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 grid md:grid-cols-2 gap-8"
        >
          <div className="glass p-10 rounded-4xl border-navy/10">
            <h4 className="text-2xl font-display font-bold text-navy mb-6 flex items-center space-x-3">
              <ClipboardCheck className="text-medical-blue w-6 h-6" />
              <span>What to Bring</span>
            </h4>
            <ul className="space-y-4">
              {[
                "Valid Photo Identification (Driver's License, Passport)",
                "Current Health Insurance Card",
                "List of Current Medications & Dosages",
                "Payment for Co-pay or Self-pay Fees",
                "Legal Guardian (for patients under 18)"
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-navy/50 text-sm">
                  <div className="w-1.5 h-1.5 bg-medical-blue rounded-full mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass p-10 rounded-4xl border-navy/10">
            <h4 className="text-2xl font-display font-bold text-navy mb-6 flex items-center space-x-3">
              <ShieldCheck className="text-medical-blue w-6 h-6" />
              <span>Clinical Protocols</span>
            </h4>
            <div className="space-y-6">
              <p className="text-navy/50 text-sm leading-relaxed">
                To maintain a safe clinical environment, we ask that all patients follow our on-site safety protocols. If you are experiencing severe respiratory symptoms, please wear a mask upon entry.
              </p>
              <div className="bg-medical-blue/10 p-4 rounded-2xl border border-medical-blue/20">
                <p className="text-xs text-medical-blue font-bold uppercase tracking-widest">Emergency Notice</p>
                <p className="text-xs text-navy/40 mt-1">If you are experiencing chest pain or severe trauma, call 911 immediately.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-col items-center space-y-6"
        >
          <div className="flex items-center space-x-6 text-navy/20">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">HIPAA Compliant</span>
            </div>
            <div className="w-px h-4 bg-navy/10" />
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5" />
              <span>SSL Encrypted</span>
            </div>
          </div>
          <p className="text-[10px] text-navy/10 font-medium max-w-md text-center uppercase tracking-widest leading-loose">
            Stat One Urgent Care uses 256-bit AES encryption for all patient data transmissions. Your health information is protected under federal law.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
