import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../constants';
import {
  ChevronDown,
  Plus,
  Minus,
  BookOpen,
  GraduationCap,
  HeartPulse,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  FileText,
  ShieldCheck,
  Download,
  MessageSquare,
  Clock,
} from 'lucide-react';
import SymptomChecker from '../components/SymptomChecker';
import emergencyImage from '@/Assets/images/emergency.jpg';
import diagnosticImage from '@/Assets/images/clinic.jpg';
import allergicImage from '@/Assets/images/allergic.jpg';
import injuryImage from '@/Assets/images/injury.jpg';
import doctorImage from '@/Assets/images/stat one.jpg';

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

const blogPosts = [
  {
    title: "When to Visit Urgent Care vs. The Emergency Room",
    category: "Education",
    date: "Feb 15, 2026",
    image: emergencyImage,
    readTime: "8 min read",
    excerpt: "Understanding the clinical capabilities of different medical facilities can save you time, money, and potentially your life.",
    videoUrl: "https://www.youtube.com/embed/3vZ3Z9ZzQ0U"
  },
  {
    title: "The Rise of On-Site Diagnostics in Modern Medicine",
    category: "Technology",
    date: "Feb 10, 2026",
    image: diagnosticImage,
    readTime: "12 min read",
    excerpt: "How digital X-ray and rapid lab testing are revolutionizing the speed of patient care in the outpatient setting.",
    videoUrl: "https://www.youtube.com/embed/bm0sZ2spSjs"
  },
  {
    title: "Pediatric Wellness: Managing Seasonal Allergies in Kids",
    category: "Pediatrics",
    date: "Feb 05, 2026",
    image: allergicImage,
    readTime: "10 min read",
    excerpt: "A guide for parents on identifying allergy triggers and providing immediate relief for acute respiratory distress.",
    videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw"
  },
  {
    title: "First Aid Basics for Home Injuries",
    category: "Safety",
    date: "Jan 20, 2026",
    image: injuryImage,
    readTime: "7 min read",
    excerpt: "Essential steps to take immediately after a minor injury before arriving at our clinical unit for professional treatment.",
    videoUrl: "https://www.youtube.com/embed/6wZkPp0iVKI"
  },
  {
    title: "Post-Visit Care: Recovery Tips",
    category: "Recovery",
    date: "Jan 15, 2026",
    image: doctorImage,
    readTime: "4 min read",
    excerpt: "Optimizing your healing process after receiving treatment for lacerations, fractures, or acute illnesses.",
    videoUrl: "https://www.youtube.com/embed/2A7Zk2l-0Wg"
  }
];

const FAQItem = ({ faq, index, isOpen, onToggle }: any) => {
  return (
    <motion.div 
      variants={itemVariants}
      className={`glass-card rounded-3xl border-navy/5 overflow-hidden transition-all duration-500 ${isOpen ? 'shadow-2xl shadow-medical-blue/5 border-medical-blue/20' : 'hover:shadow-xl'}`}
    >
      <button 
        onClick={onToggle}
        className="w-full p-8 flex items-center justify-between text-left group"
      >
        <div className="flex items-center space-x-6">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-medical-blue text-white' : 'bg-medical-blue/10 text-medical-blue'}`}>
            <span className="font-display font-black text-lg">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="text-xl font-bold text-navy group-hover:text-medical-blue transition-colors">{faq.question}</h3>
        </div>
        <div className={`w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center transition-transform duration-500 ${isOpen ? 'rotate-180 bg-medical-blue/10 text-medical-blue' : ''}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-8 pb-8 ml-[72px]">
              <div className="prose prose-navy max-w-none text-navy/60 font-medium leading-relaxed border-t border-navy/5 pt-6">
                {faq.answer}
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <button className="text-sm font-bold text-medical-blue hover:underline">Was this helpful?</button>
                <div className="h-4 w-px bg-navy/10" />
                <button className="text-sm font-bold text-navy/40 hover:text-navy">Report an issue</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Resources() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [scrollPos, setScrollPos] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('blog-slider');
    if (container) {
      const scrollAmount = 400;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pt-32 pb-24 page-shell">
      {/* Header */}
      <section className="mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center space-x-2 bg-medical-blue/10 text-medical-blue px-4 py-2 rounded-full text-sm font-bold mb-6"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Patient Education Hub</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-extrabold text-navy mb-8 leading-none tracking-tighter"
            >
              Knowledge is the <br />
              <span className="text-medical-blue">First Step to Healing.</span>
            </motion.h1>
            <div className="relative max-w-xl mx-auto mt-12">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for symptoms, treatments, or guides..." 
                className="w-full pl-16 pr-8 py-6 rounded-3xl glass-card border-navy/5 focus:outline-none focus:ring-2 focus:ring-medical-blue/20 transition-all text-lg font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Netflix Style Slider */}
      <section className="mb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-display font-bold text-navy">Featured Education</h2>
            <p className="text-navy/50 font-medium">Expert insights from our clinical team.</p>
          </div>
          <div className="flex space-x-4">
            <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full glass-card border-navy/10 flex items-center justify-center hover:bg-medical-blue hover:text-white transition-all">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full glass-card border-navy/10 flex items-center justify-center hover:bg-medical-blue hover:text-white transition-all">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div 
          id="blog-slider"
          className="flex space-x-8 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-12 no-scrollbar scroll-smooth"
        >
          {blogPosts.map((post, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[350px] md:min-w-[450px] group"
            >
              <div className="glass-card rounded-5xl overflow-hidden border-navy/5 hover-glow">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-60" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl text-xs font-bold text-medical-blue shadow-lg">
                    {post.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-medical-blue transition-colors leading-tight">{post.title}</h3>
                  <div className="flex items-center justify-between text-navy/40 text-sm font-bold uppercase tracking-widest">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <SymptomChecker />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* FAQ Section */}
          <motion.div
            className="lg:col-span-2 space-y-24"
            variants={containerVariants}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.section variants={itemVariants}>
              <div className="flex items-center space-x-4 mb-12">
                <div className="bg-medical-blue p-3 rounded-2xl shadow-lg shadow-medical-blue/20">
                  <HeartPulse className="text-white w-6 h-6" />
                </div>
                <h2 className="text-4xl font-display font-bold text-navy">Common Questions</h2>
              </div>
              
              <div className="space-y-6">
                {FAQS.map((faq, idx) => (
                  <FAQItem 
                    key={idx} 
                    faq={faq} 
                    index={idx} 
                    isOpen={openIndex === idx}
                    onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                  />
                ))}
              </div>
            </motion.section>

            <motion.section variants={itemVariants}>
              <div className="flex items-center space-x-4 mb-12">
                <div className="bg-medical-blue p-3 rounded-2xl shadow-lg shadow-medical-blue/20">
                  <ShieldCheck className="text-white w-6 h-6" />
                </div>
                <h2 className="text-4xl font-display font-bold text-navy">Insurance & Billing</h2>
              </div>
              
              <div className="glass p-10 rounded-4xl border-navy/5 space-y-8">
                <p className="text-navy/60 font-medium leading-relaxed">
                  Stat One is committed to transparent pricing and broad insurance coverage. We accept most major insurance plans and offer competitive self-pay rates for those without insurance.
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    "Blue Cross Blue Shield",
                    "Aetna",
                    "UnitedHealthcare",
                    "Cigna",
                    "Medicare",
                    "Humana",
                    "Kaiser Permanente",
                    "TRICARE"
                  ].map((plan, i) => (
                    <div key={i} className="flex items-center space-x-3 p-4 bg-navy/5 rounded-2xl border border-navy/5">
                      <div className="w-2 h-2 bg-medical-blue rounded-full" />
                      <span className="font-bold text-navy text-sm">{plan}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-8 border-t border-navy/5">
                  <div className="bg-medical-blue/10 p-6 rounded-3xl border border-medical-blue/20">
                    <h4 className="text-medical-blue font-black uppercase tracking-widest text-xs mb-2">Self-Pay Pricing</h4>
                    <p className="text-navy/70 text-sm font-medium">No insurance? No problem. Our flat-rate pricing starts at $150 for a standard clinical visit, including basic diagnostics.</p>
                  </div>
                </div>
              </div>
            </motion.section>
          </motion.div>

          {/* Sidebar - Quick Resources */}
          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.section
              variants={itemVariants}
              className="glass-dark p-10 rounded-5xl text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-medical-blue/20 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
              <h3 className="text-2xl font-bold mb-8 relative z-10">Patient Resources</h3>
              <div className="space-y-6 relative z-10">
                {[
                  { icon: FileText, label: 'Patient Registration Form', size: '1.2 MB' },
                  { icon: ShieldCheck, label: 'HIPAA Privacy Policy', size: '0.8 MB' },
                  { icon: FileText, label: 'Medical Records Release', size: '1.5 MB' },
                  { icon: GraduationCap, label: 'After-Care Instructions', size: '2.1 MB' }
                ].map((item, i) => (
                  <a key={i} href="#" className="flex items-center justify-between group p-4 rounded-2xl hover:bg-white/5 transition-all">
                    <div className="flex items-center space-x-4">
                      <div className="bg-white/10 p-3 rounded-xl group-hover:bg-medical-blue transition-colors">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{item.label}</p>
                        <p className="text-white/40 text-xs uppercase tracking-widest">{item.size}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-medical-blue group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </motion.section>

            <motion.section
              variants={itemVariants}
              className="bg-medical-blue p-10 rounded-5xl text-white shadow-2xl shadow-medical-blue/30"
            >
              <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
              <p className="text-white/80 mb-8 font-medium">Our clinical team is available 24/7 to answer your questions via our AI assistant.</p>
              <button className="w-full bg-white text-medical-blue py-4 rounded-2xl font-bold hover:bg-slate-white transition-all">
                Launch Stat-Bot
              </button>
            </motion.section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
