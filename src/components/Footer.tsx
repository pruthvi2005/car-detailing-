import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark/50 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-brand-cyan rounded-full flex items-center justify-center">
              <Car className="w-6 h-6 text-brand-dark" />
            </div>
            <span className="text-xl font-display font-bold tracking-tighter">
              DETAILING <span className="text-brand-cyan">PLANET</span>
            </span>
          </Link>
          <p className="text-white/60 max-w-sm mb-8">
            Premium luxury automotive detailing studio. We bring back the showroom shine to your vehicle with the latest technology and expert craftsmanship.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-dark transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-dark transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-dark transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-4">
            <li><Link to="/" className="text-white/60 hover:text-brand-cyan transition-colors">Home</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-brand-cyan transition-colors">Services</Link></li>
            <li><Link to="/booking" className="text-white/60 hover:text-brand-cyan transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contact Info</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-white/60">
              <Phone className="w-5 h-5 text-brand-cyan" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-white/60">
              <Mail className="w-5 h-5 text-brand-cyan" />
              <span>info@detailingplanet.com</span>
            </li>
            <li className="flex items-center gap-3 text-white/60">
              <MapPin className="w-5 h-5 text-brand-cyan" />
              <span>123 Luxury Lane, Automotive Hub, India</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-white/40 text-sm">
        &copy; {new Date().getFullYear()} Detailing Planet. All rights reserved.
      </div>
    </footer>
  );
};
