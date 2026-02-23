import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ShieldCheck,
  Heart
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <Activity className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-medical-blue p-2 rounded-xl shadow-lg shadow-medical-blue/20">
                <Activity className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-black text-white leading-none tracking-tighter">STAT ONE</span>
                <span className="text-[10px] font-bold text-medical-blue uppercase tracking-[0.2em] leading-none mt-1">Urgent Care</span>
              </div>
            </Link>
            <p className="text-white/50 leading-relaxed font-medium">
              Stat One is redefining the urgent care experience through expert clinical care, advanced technology, and a commitment to patient comfort.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-medical-blue transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Patient Hub', 'Contact', 'Book Appointment'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Book Appointment' ? '/appointment' : link === 'Patient Hub' ? '/resources' : `/${link.toLowerCase()}`} 
                    className="text-white/40 hover:text-medical-blue transition-colors font-medium"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Top Services</h4>
            <ul className="space-y-4">
              {['General Illness', 'Minor Injury', 'Pediatric Care', 'Lab Testing', 'X-Ray Services'].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-white/40 hover:text-medical-blue transition-colors font-medium">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-lg font-bold mb-8 text-white">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/5 p-3 rounded-xl">
                  <MapPin className="text-medical-blue w-5 h-5" />
                </div>
                <p className="text-white/50 text-sm font-medium">123 Medical Plaza, Suite 400<br />Health City, HC 90210</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-white/5 p-3 rounded-xl">
                  <Phone className="text-medical-blue w-5 h-5" />
                </div>
                <p className="text-white/50 text-sm font-medium">(555) 123-4567</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-white/5 p-3 rounded-xl">
                  <Mail className="text-medical-blue w-5 h-5" />
                </div>
                <p className="text-white/50 text-sm font-medium">care@statone.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-sm font-medium">
            © 2026 Stat One Urgent Care Center. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 text-white/20 text-sm font-medium">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <div className="flex items-center space-x-2 text-medical-blue">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-bold uppercase tracking-widest text-[10px]">HIPAA Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
