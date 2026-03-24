import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Car, Calendar, ShieldCheck, User, LogOut } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { getUserProfile, createUserProfile } from '../services/db';
import { UserProfile } from '../types';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        const profile = await getUserProfile(authUser.uid);
        if (profile) {
          setUser(profile);
        } else {
          const newProfile: UserProfile = {
            uid: authUser.uid,
            email: authUser.email || '',
            displayName: authUser.displayName || 'User',
            photoURL: authUser.photoURL || '',
            role: authUser.email === 'pruthvireddy618@gmail.com' ? 'admin' : 'user'
          };
          await createUserProfile(newProfile);
          setUser(newProfile);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: Car },
    { name: 'Services', path: '/services', icon: ShieldCheck },
    { name: 'Book Now', path: '/booking', icon: Calendar },
  ];

  if (user?.role === 'admin') {
    navLinks.push({ name: 'Admin', path: '/admin', icon: User });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-cyan rounded-full flex items-center justify-center">
            <Car className="w-6 h-6 text-brand-dark" />
          </div>
          <span className="text-xl font-display font-bold tracking-tighter">
            DETAILING <span className="text-brand-cyan">PLANET</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-brand-cyan ${
                location.pathname === link.path ? 'text-brand-cyan' : 'text-white/60'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {user ? (
            <div className="flex items-center gap-4">
              <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border border-brand-cyan" />
              <button onClick={handleLogout} className="text-white/60 hover:text-red-400 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button onClick={handleLogin} className="btn-primary py-2 px-4 text-sm">
              Login
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-brand-dark border-b border-white/10 p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-lg font-medium text-white/80 hover:text-brand-cyan"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
            {!user && (
              <button onClick={handleLogin} className="btn-primary w-full mt-4">
                Login
              </button>
            )}
            {user && (
              <button onClick={handleLogout} className="btn-outline w-full mt-4 flex items-center justify-center gap-2">
                <LogOut className="w-5 h-5" /> Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
