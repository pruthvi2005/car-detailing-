import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Star, Car, CheckCircle2 } from 'lucide-react';
import { subscribeToServices } from '../services/db';
import { Service } from '../types';

export const Services = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToServices(setServices);
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-32 pb-32">
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-4 block">Our Services</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-none">
            PREMIUM <span className="text-brand-cyan">CARE</span> FOR YOUR VEHICLE
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            From basic washes to advanced ceramic coatings, we offer a wide range of services to keep your car looking its best.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden group hover:border-brand-cyan/30 transition-all flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.imageUrl} 
                  alt={service.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 bg-brand-cyan text-brand-dark font-bold px-4 py-2 rounded-full text-sm">
                  ₹{service.price}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-cyan transition-colors">{service.name}</h3>
                <p className="text-white/60 text-sm mb-8 leading-relaxed flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <Link 
                    to="/booking" 
                    state={{ serviceId: service.id }}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    Book Now <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="mt-40 bg-white/5 py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-4 block">The Result</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8 leading-tight">SEE THE DIFFERENCE</h2>
            <p className="text-white/60 mb-12 leading-relaxed">
              Our detailing process is designed to bring back the original clarity and depth of your car's paint. We use multi-stage correction and premium protection to ensure long-lasting results.
            </p>
            <ul className="space-y-6">
              {[
                { title: "Swirl Removal", desc: "Eliminating micro-scratches that dull the paint." },
                { title: "Gloss Enhancement", desc: "Boosting depth and reflectivity of the finish." },
                { title: "Surface Protection", desc: "Sealing the paint against environmental damage." }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-brand-cyan" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-brand-cyan/10 blur-3xl rounded-full" />
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=1000" 
                alt="Before and After" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-full bg-brand-cyan relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-brand-cyan rounded-full flex items-center justify-center shadow-2xl shadow-brand-cyan/50">
                    <Car className="w-6 h-6 text-brand-dark" />
                  </div>
                </div>
              </div>
              <div className="absolute top-8 left-8 bg-brand-dark/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">Before</div>
              <div className="absolute top-8 right-8 bg-brand-cyan/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10 text-brand-dark">After</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
