import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Star, ArrowRight, Car, CheckCircle2 } from 'lucide-react';
import { subscribeToSettings, subscribeToServices } from '../services/db';
import { SiteSettings, Service } from '../types';

export const Home = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const defaultSettings: SiteSettings = {
      heroTitle: "THE ART OF AUTOMOTIVE CARE",
      heroSubtitle:
        "Premium luxury automotive detailing studio. We bring back the showroom shine to your vehicle with expert craftsmanship.",
      primaryColor: "#0B1E33",
      secondaryColor: "#00D4FF",
      accentColor: "#FFD700",
      // Optional fields can be absent
    };

    // Subscribe so Admin updates show on the index page immediately.
    const unsubscribeSettings = subscribeToSettings((s) => {
      setSettings(s || defaultSettings);
    });

    const unsubscribe = subscribeToServices(setServices);
    return () => {
      unsubscribe();
      unsubscribeSettings();
    };
  }, []);

  const features = [
    { icon: ShieldCheck, title: "Ceramic Coating", desc: "Long-lasting protection and deep gloss for your car's paint." },
    { icon: Zap, title: "Paint Correction", desc: "Removing swirls and scratches to restore original clarity." },
    { icon: Star, title: "Interior Detailing", desc: "Deep cleaning and conditioning for a factory-fresh feel." },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/80 to-brand-dark z-10" />
          <img 
            src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Car Detailing" 
            className="w-full h-full object-cover scale-110 animate-pulse-slow"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-none">
              {settings?.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={i === 2 ? 'text-brand-cyan' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
              {settings?.heroSubtitle}
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/booking" className="btn-primary flex items-center gap-2 group">
                Book Appointment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent" />
      </section>

      {/* Features Grid */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-10 hover:border-brand-cyan/30 transition-all group"
            >
              <div className="w-16 h-16 bg-brand-cyan/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-brand-cyan" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-4 block">Our Services</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">PREMIUM CARE FOR YOUR VEHICLE</h2>
            </div>
            <Link to="/services" className="text-brand-cyan flex items-center gap-2 font-bold hover:gap-4 transition-all">
              View All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[500px] rounded-3xl overflow-hidden"
              >
                <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                  <p className="text-white/60 text-sm mb-6 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-brand-cyan font-bold text-xl">₹{service.price}</span>
                    <Link to="/booking" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark hover:bg-brand-cyan transition-colors">
                      <ArrowRight className="w-6 h-6" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-cyan/20 blur-3xl rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=800" 
              alt="Detailing Process" 
              className="rounded-3xl relative z-10"
            />
            <div className="absolute -bottom-10 -right-10 glass-card p-8 z-20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-brand-dark fill-brand-dark" />
                </div>
                <div>
                  <div className="text-2xl font-bold">4.9/5</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">Customer Rating</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-4 block">Why Detailing Planet</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-8 leading-tight">WE DON'T JUST CLEAN, WE RESTORE</h2>
            <p className="text-white/60 mb-12 leading-relaxed">
              At Detailing Planet, we treat every vehicle like a masterpiece. Our team of certified professionals uses only the highest quality products and state-of-the-art equipment to ensure your car receives the best care possible.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Certified Professionals",
                "Premium Products",
                "Attention to Detail",
                "Customer Satisfaction",
                "Latest Technology",
                "Eco-Friendly Methods"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
