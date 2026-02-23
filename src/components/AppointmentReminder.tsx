import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Calendar, MapPin, X, ChevronRight, Clock, ShieldCheck, Trash2 } from 'lucide-react';
import { AppointmentData } from '../types';

export default function AppointmentReminder() {
  const [nextAppointment, setNextAppointment] = useState<AppointmentData | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const checkAppointments = () => {
    const data = localStorage.getItem('stat_appointments');
    if (data) {
      const appointments: AppointmentData[] = JSON.parse(data);
      const future = appointments
        .filter(a => new Date(a.date).getTime() > Date.now())
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      if (future.length > 0) {
        setNextAppointment(future[0]);
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    }
  };

  useEffect(() => {
    checkAppointments();
    const interval = setInterval(checkAppointments, 60000);
    window.addEventListener('appointment_updated', checkAppointments);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('appointment_updated', checkAppointments);
    };
  }, []);

  if (!isVisible || !nextAppointment) return null;

  const apptDate = new Date(nextAppointment.date);

  const handleDeleteReminder = () => {
    const data = localStorage.getItem('stat_appointments');
    if (data) {
      const appointments: AppointmentData[] = JSON.parse(data);
      const filtered = appointments.filter(a => a.id !== nextAppointment.id);
      localStorage.setItem('stat_appointments', JSON.stringify(filtered));
    }
    setIsVisible(false);
    setNextAppointment(null);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          className="fixed bottom-28 right-8 w-80 z-40"
        >
          <div className="glass-dark rounded-4xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="bg-medical-blue p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Bell className="text-white w-4 h-4" />
                </div>
                <span className="text-white font-bold text-sm">Upcoming Visit</span>
              </div>
              <button onClick={() => setIsVisible(false)} className="text-white/60 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/5 p-2 rounded-xl mt-1">
                    <Calendar className="text-medical-blue w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Date & Time</p>
                    <p className="text-white font-bold text-sm">
                      {apptDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {apptDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/5 p-2 rounded-xl mt-1">
                    <MapPin className="text-medical-blue w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Location</p>
                    <p className="text-white font-bold text-sm">{nextAppointment.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <button className="w-full btn-primary !py-3 !rounded-xl text-sm flex items-center justify-center space-x-2 group">
                  <span>Get Directions</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={handleDeleteReminder}
                  className="w-full flex items-center justify-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40 hover:text-white/80 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete reminder</span>
                </button>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-white/10">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Check-In</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
