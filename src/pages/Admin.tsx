import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  Calendar, 
  Settings, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  AlertCircle,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { auth, storage } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { 
  getUserProfile, 
  subscribeToServices, 
  addService, 
  updateService, 
  deleteService,
  subscribeToAppointments,
  updateAppointmentStatus,
  getSettings,
  updateSettings
} from '../services/db';
import { Service, Appointment, SiteSettings, UserProfile } from '../types';

export const Admin = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'services' | 'appointments' | 'settings'>('dashboard');
  const [loading, setLoading] = useState(true);

  // Data States
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Form States
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState<Omit<Service, 'id'>>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    order: 0
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        const profile = await getUserProfile(authUser.uid);
        if (profile?.role === 'admin') {
          setUser(profile);
          setLoading(false);
        } else {
          navigate('/');
        }
      } else {
        navigate('/');
      }
    });

    const unsubscribeServices = subscribeToServices(setServices);
    const unsubscribeAppointments = subscribeToAppointments(setAppointments);
    const fetchSettings = async () => {
      const s = await getSettings();
      if (s) setSettings(s);
    };
    fetchSettings();

    return () => {
      unsubscribeAuth();
      unsubscribeServices();
      unsubscribeAppointments();
    };
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const storageRef = ref(storage, `services/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setServiceForm({ ...serviceForm, imageUrl: url });
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService?.id) {
        await updateService(editingService.id, serviceForm);
      } else {
        await addService(serviceForm);
      }
      setIsServiceModalOpen(false);
      setEditingService(null);
      setServiceForm({ name: '', description: '', price: 0, imageUrl: '', order: services.length });
    } catch (error) {
      console.error('Save service failed:', error);
      alert('Failed to save service. Check the browser console for the exact error.');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await deleteService(id);
    } catch (error) {
      console.error('Delete service failed:', error);
      alert('Failed to delete service. Check the browser console for the exact error.');
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      await updateSettings(settings);
      alert('Settings updated successfully!');
    } catch (error) {
      console.error('Update settings failed:', error);
      alert('Failed to update settings. Check the browser console for the exact error.');
    }
  };

  const handleSeedData = async () => {
    if (!window.confirm('This will add sample services and default settings. Continue?')) return;
    
    const sampleServices: Omit<Service, 'id'>[] = [
      { name: 'Ceramic Coating', description: 'Ultimate protection with 9H hardness and deep gloss finish.', price: 15000, imageUrl: 'https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=800', order: 0 },
      { name: 'Paint Correction', description: 'Multi-stage machine polishing to remove swirls and scratches.', price: 8000, imageUrl: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800', order: 1 },
      { name: 'Interior Spa', description: 'Deep steam cleaning and leather conditioning for a factory finish.', price: 4500, imageUrl: 'https://images.unsplash.com/photo-1507133366044-c99f27df5540?auto=format&fit=crop&q=80&w=800', order: 2 }
    ];

    const defaultSettings: SiteSettings = {
      heroTitle: "THE ART OF AUTOMOTIVE CARE",
      heroSubtitle: "Premium luxury automotive detailing studio. We bring back the showroom shine to your vehicle with expert craftsmanship.",
      primaryColor: "#0B1E33",
      secondaryColor: "#00D4FF",
      accentColor: "#FFD700"
    };

    try {
      for (const s of sampleServices) {
        await addService(s);
      }
      await updateSettings(defaultSettings);
      alert('Sample data seeded successfully!');
      window.location.reload();
    } catch (error) {
      console.error('Seeding failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark">
        <div className="w-12 h-12 border-4 border-brand-cyan border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex pt-20">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-brand-dark border-r border-white/10 flex flex-col">
        <div className="p-6 flex-grow">
          <ul className="space-y-4">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'services', icon: ShieldCheck, label: 'Services' },
              { id: 'appointments', icon: Calendar, label: 'Appointments' },
              { id: 'settings', icon: Settings, label: 'Settings' }
            ].map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                    activeTab === tab.id 
                      ? 'bg-brand-cyan text-brand-dark font-bold' 
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-6 h-6 shrink-0" />
                  <span className="hidden lg:block">{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
            <LogOut className="w-6 h-6 shrink-0" />
            <span className="hidden lg:block">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 lg:p-12 overflow-y-auto">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold tracking-tighter uppercase">{activeTab}</h1>
            <p className="text-white/40 text-sm mt-2">Manage your detailing empire.</p>
          </div>
          {activeTab === 'services' && (
            <button 
              onClick={() => {
                setEditingService(null);
                setServiceForm({ name: '', description: '', price: 0, imageUrl: '', order: services.length });
                setIsServiceModalOpen(true);
              }}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" /> Add Service
            </button>
          )}
        </header>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8">
              <div className="text-white/40 text-xs uppercase tracking-widest mb-2">Total Appointments</div>
              <div className="text-5xl font-display font-bold text-brand-cyan">{appointments.length}</div>
            </div>
            <div className="glass-card p-8">
              <div className="text-white/40 text-xs uppercase tracking-widest mb-2">Active Services</div>
              <div className="text-5xl font-display font-bold text-brand-gold">{services.length}</div>
            </div>
            <div className="glass-card p-8">
              <div className="text-white/40 text-xs uppercase tracking-widest mb-2">Pending Requests</div>
              <div className="text-5xl font-display font-bold text-white">
                {appointments.filter(a => a.status === 'pending').length}
              </div>
            </div>
            <div className="col-span-1 md:col-span-3 glass-card p-8 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">System Utilities</h3>
                <p className="text-white/40 text-sm">Populate your site with initial sample data.</p>
              </div>
              <button 
                onClick={handleSeedData}
                className="btn-outline py-2 px-6 text-sm"
              >
                Seed Sample Data
              </button>
            </div>
            <div className="col-span-1 md:col-span-3 glass-card p-8">
              <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {appointments.slice(0, 5).map((a) => (
                  <div key={a.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        a.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                        a.status === 'confirmed' ? 'bg-green-500/20 text-green-500' :
                        'bg-white/10 text-white/40'
                      }`}>
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold">{a.name}</div>
                        <div className="text-xs text-white/40">{a.date} at {a.time}</div>
                      </div>
                    </div>
                    <div className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10">
                      {a.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="glass-card overflow-hidden group">
                <div className="h-48 relative">
                  <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-4">
                    <button 
                      onClick={() => {
                        setEditingService(service);
                        setServiceForm({ ...service });
                        setIsServiceModalOpen(true);
                      }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-dark hover:bg-brand-cyan transition-colors"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDeleteService(service.id!)}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-dark hover:bg-red-500 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <div className="text-brand-cyan font-bold">₹{service.price}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-6 text-xs uppercase tracking-widest text-white/40">Customer</th>
                    <th className="p-6 text-xs uppercase tracking-widest text-white/40">Service</th>
                    <th className="p-6 text-xs uppercase tracking-widest text-white/40">Date & Time</th>
                    <th className="p-6 text-xs uppercase tracking-widest text-white/40">Status</th>
                    <th className="p-6 text-xs uppercase tracking-widest text-white/40">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {appointments.map((a) => (
                    <tr key={a.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-6">
                        <div className="font-bold">{a.name}</div>
                        <div className="text-xs text-white/40">{a.email}</div>
                        <div className="text-xs text-white/40">{a.phone}</div>
                      </td>
                      <td className="p-6">
                        <div className="text-sm">{services.find(s => s.id === a.serviceId)?.name || 'Unknown'}</div>
                      </td>
                      <td className="p-6">
                        <div className="text-sm">{a.date}</div>
                        <div className="text-xs text-white/40">{a.time}</div>
                      </td>
                      <td className="p-6">
                        <select 
                          value={a.status}
                          onChange={(e) => updateAppointmentStatus(a.id!, e.target.value as any)}
                          className="bg-brand-dark border border-white/10 rounded-lg px-3 py-1 text-xs outline-none focus:border-brand-cyan"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => updateAppointmentStatus(a.id!, 'confirmed')}
                            className="w-8 h-8 rounded-lg bg-green-500/20 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => updateAppointmentStatus(a.id!, 'cancelled')}
                            className="w-8 h-8 rounded-lg bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && settings && (
          <div className="max-w-2xl">
            <form onSubmit={handleUpdateSettings} className="glass-card p-8 space-y-8">
              <div>
                <label className="label-field">Hero Title</label>
                <input 
                  type="text" 
                  className="input-field w-full" 
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                />
              </div>
              <div>
                <label className="label-field">Hero Subtitle</label>
                <textarea 
                  className="input-field w-full h-32 resize-none" 
                  value={settings.heroSubtitle}
                  onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="label-field">Primary Color</label>
                  <input 
                    type="color" 
                    className="w-full h-12 bg-transparent rounded-xl cursor-pointer" 
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label-field">Secondary Color</label>
                  <input 
                    type="color" 
                    className="w-full h-12 bg-transparent rounded-xl cursor-pointer" 
                    value={settings.secondaryColor}
                    onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label-field">Accent Color</label>
                  <input 
                    type="color" 
                    className="w-full h-12 bg-transparent rounded-xl cursor-pointer" 
                    value={settings.accentColor}
                    onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> Save Settings
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Service Modal */}
      <AnimatePresence>
        {isServiceModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsServiceModalOpen(false)}
              className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 glass-card w-full max-w-2xl p-8 lg:p-12"
            >
              <header className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-display font-bold tracking-tighter uppercase">
                  {editingService ? 'Edit Service' : 'Add New Service'}
                </h2>
                <button onClick={() => setIsServiceModalOpen(false)} className="text-white/40 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </header>

              <form onSubmit={handleSaveService} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="label-field">Service Name</label>
                    <input 
                      required
                      type="text" 
                      className="input-field w-full" 
                      placeholder="e.g. Ceramic Coating"
                      value={serviceForm.name}
                      onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="label-field">Description</label>
                    <textarea 
                      required
                      className="input-field w-full h-32 resize-none" 
                      placeholder="Describe the service..."
                      value={serviceForm.description}
                      onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label-field">Price (₹)</label>
                    <input 
                      required
                      type="number" 
                      className="input-field w-full" 
                      value={serviceForm.price}
                      onChange={(e) => setServiceForm({ ...serviceForm, price: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="label-field">Display Order</label>
                    <input 
                      required
                      type="number" 
                      className="input-field w-full" 
                      value={serviceForm.order}
                      onChange={(e) => setServiceForm({ ...serviceForm, order: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="label-field">Service Image</label>
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                        {serviceForm.imageUrl ? (
                          <img src={serviceForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-8 h-8 text-white/20" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleImageUpload}
                          className="hidden" 
                          id="image-upload" 
                        />
                        <label 
                          htmlFor="image-upload" 
                          className="btn-outline w-full flex items-center justify-center gap-2 cursor-pointer py-2 text-sm"
                        >
                          {uploading ? 'Uploading...' : 'Choose Image'}
                        </label>
                        <p className="text-[10px] text-white/40 mt-2 uppercase tracking-widest">Recommended: 1200x800px JPG/PNG</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button type="button" onClick={() => setIsServiceModalOpen(false)} className="btn-outline flex-grow">Cancel</button>
                  <button type="submit" disabled={uploading} className="btn-primary flex-grow">
                    {editingService ? 'Update Service' : 'Create Service'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
