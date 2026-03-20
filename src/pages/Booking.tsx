import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { createAppointment, subscribeToServices } from '../services/db';
import { Service } from '../types';
import { format, addDays, startOfToday } from 'date-fns';

export const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceId: location.state?.serviceId || '',
    date: format(addDays(startOfToday(), 1), 'yyyy-MM-dd'),
    time: '10:00'
  });

  useEffect(() => {
    const unsubscribe = subscribeToServices(setServices);
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createAppointment(formData);
      setIsSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 max-w-lg w-full text-center"
        >
          <div className="w-24 h-24 bg-brand-cyan/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-brand-cyan" />
          </div>
          <h2 className="text-4xl font-display font-bold mb-4">BOOKING CONFIRMED!</h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Thank you for choosing Detailing Planet. We've received your appointment request and will contact you shortly to confirm the details.
          </p>
          <div className="flex flex-col gap-4">
            <button onClick={() => navigate('/')} className="btn-primary w-full">Back to Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32">
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-4 block">Book Now</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-none">
            SCHEDULE YOUR <span className="text-brand-cyan">SESSION</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Ready to give your car the treatment it deserves? Fill out the form below and we'll handle the rest.
          </p>
        </motion.div>
      </section>

      <section className="max-w-4xl mx-auto px-6">
        <div className="glass-card p-8 md:p-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="col-span-1 md:col-span-2">
              <label className="label-field">Select Service</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, serviceId: service.id || '' })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col gap-2 ${
                      formData.serviceId === service.id 
                        ? 'border-brand-cyan bg-brand-cyan/10' 
                        : 'border-white/10 bg-white/5 hover:border-white/30'
                    }`}
                  >
                    <span className="font-bold text-sm">{service.name}</span>
                    <span className="text-xs text-white/40">₹{service.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label-field">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="input-field w-full pl-12"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label-field">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  required
                  type="email"
                  placeholder="john@example.com"
                  className="input-field w-full pl-12"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label-field">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  required
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="input-field w-full pl-12"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label-field">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  required
                  type="date"
                  min={format(addDays(startOfToday(), 1), 'yyyy-MM-dd')}
                  className="input-field w-full pl-12"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label-field">Preferred Time</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <select
                  required
                  className="input-field w-full pl-12 appearance-none"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                >
                  {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                    <option key={t} value={t} className="bg-brand-dark">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 pt-6">
              <button
                disabled={isSubmitting || !formData.serviceId}
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-3"
              >
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                <ArrowRight className="w-5 h-5" />
              </button>
              {!formData.serviceId && (
                <p className="text-center text-red-400 text-xs mt-4">Please select a service before confirming.</p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-4xl mx-auto px-6 mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {[
          { icon: ShieldCheck, title: "Secure Booking", desc: "Your data is protected." },
          { icon: Clock, title: "Flexible Timing", desc: "Choose what suits you." },
          { icon: CheckCircle2, title: "Expert Care", desc: "Certified professionals." }
        ].map((badge, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-cyan/10 flex items-center justify-center shrink-0">
              <badge.icon className="w-6 h-6 text-brand-cyan" />
            </div>
            <div>
              <h4 className="font-bold text-sm">{badge.title}</h4>
              <p className="text-xs text-white/40">{badge.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
