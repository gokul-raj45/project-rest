'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, UtensilsCrossed, CalendarDays, ImageIcon,
  LogOut, Users, TrendingUp, CheckCircle, XCircle, Clock,
  Pencil, Trash2, Plus, Search, Eye, EyeOff, Save, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { MENU_ITEMS, CATEGORY_INFO } from '@/data/restaurant';
import { formatPrice } from '@/lib/utils';
import type { MenuItem, MenuCategory } from '@/types';

type Tab = 'overview' | 'reservations' | 'menu' | 'gallery';

// Mock reservation data
const MOCK_RESERVATIONS = [
  { id: 'r1', name: 'Arjun Kumar', phone: '9876543210', date: '2024-12-20', time: '7:30 PM', guests: 4, status: 'confirmed', specialRequests: 'Anniversary dinner, please decorate the table', createdAt: '2024-12-18' },
  { id: 'r2', name: 'Priya Rajan', phone: '9876543211', date: '2024-12-20', time: '8:00 PM', guests: 2, status: 'pending', specialRequests: '', createdAt: '2024-12-18' },
  { id: 'r3', name: 'Mohammed Farhan', phone: '9876543212', date: '2024-12-21', time: '1:00 PM', guests: 6, status: 'pending', specialRequests: 'Need high chairs for 2 kids', createdAt: '2024-12-19' },
  { id: 'r4', name: 'Deepa Suresh', phone: '9876543213', date: '2024-12-19', time: '7:00 PM', guests: 3, status: 'confirmed', specialRequests: '', createdAt: '2024-12-17' },
  { id: 'r5', name: 'Ravi Shankar', phone: '9876543214', date: '2024-12-18', time: '8:30 PM', guests: 8, status: 'cancelled', specialRequests: 'Corporate dinner', createdAt: '2024-12-16' },
];

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmed', color: 'text-green-400 bg-green-400/10 border-green-400/30', Icon: CheckCircle },
  pending: { label: 'Pending', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30', Icon: Clock },
  cancelled: { label: 'Cancelled', color: 'text-red-400 bg-red-400/10 border-red-400/30', Icon: XCircle },
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [reservations, setReservations] = useState(MOCK_RESERVATIONS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [searchMenu, setSearchMenu] = useState('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editAvailable, setEditAvailable] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('gokul_admin_auth');
    if (!auth) router.push('/admin/login');
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('gokul_admin_auth');
    router.push('/admin/login');
    toast.success('Logged out successfully');
  };

  const updateReservationStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    toast.success(`Reservation ${status}`);
  };

  const startEdit = (item: MenuItem) => {
    setEditingItem(item);
    setEditPrice(item.price.toString());
    setEditAvailable(item.available);
  };

  const saveEdit = () => {
    if (!editingItem) return;
    const price = parseFloat(editPrice);
    if (isNaN(price) || price <= 0) { toast.error('Enter a valid price'); return; }
    setMenuItems(prev => prev.map(item =>
      item.id === editingItem.id ? { ...item, price, available: editAvailable } : item
    ));
    setEditingItem(null);
    toast.success('Menu item updated!');
  };

  const toggleAvailability = (id: string) => {
    setMenuItems(prev => prev.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  const filteredMenu = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchMenu.toLowerCase()) ||
    item.category.includes(searchMenu.toLowerCase())
  );

  const stats = {
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === 'confirmed').length,
    pending: reservations.filter(r => r.status === 'pending').length,
    totalGuests: reservations.filter(r => r.status === 'confirmed').reduce((sum, r) => sum + r.guests, 0),
  };

  const TABS = [
    { id: 'overview' as Tab, label: 'Overview', Icon: LayoutDashboard },
    { id: 'reservations' as Tab, label: 'Reservations', Icon: CalendarDays },
    { id: 'menu' as Tab, label: 'Menu', Icon: UtensilsCrossed },
    { id: 'gallery' as Tab, label: 'Gallery', Icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-brown-950 border-r border-gold-500/10 flex flex-col z-30 hidden md:flex">
        {/* Logo */}
        <div className="p-6 border-b border-gold-500/10">
          <div className="font-display text-lg font-bold gold-text">Gokul Garden</div>
          <div className="text-xs text-cream/40 tracking-widest uppercase mt-0.5">Admin Dashboard</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === id
                  ? 'bg-gold-500 text-dark-bg'
                  : 'text-cream/60 hover:text-cream hover:bg-cream/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
              {id === 'reservations' && stats.pending > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-yellow-500 text-dark-bg text-xs flex items-center justify-center font-bold">
                  {stats.pending}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gold-500/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cream/60 hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-brown-950 border-b border-gold-500/10 px-4 py-3 flex items-center justify-between">
        <span className="font-display font-bold gold-text">Admin</span>
        <div className="flex gap-1">
          {TABS.map(({ id, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`p-2.5 rounded-lg transition-colors ${activeTab === id ? 'bg-gold-500 text-dark-bg' : 'text-cream/50'}`}
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
          <button onClick={handleLogout} className="p-2.5 rounded-lg text-cream/50 hover:text-red-400">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:pl-64 pt-16 md:pt-0">
        <div className="max-w-6xl mx-auto p-6 md:p-8">

          {/* Overview Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mb-8">
                  <h1 className="font-display text-3xl font-bold text-cream">Dashboard</h1>
                  <p className="text-cream/50 text-sm mt-1">Welcome back! Here's what's happening today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                  {[
                    { label: 'Total Reservations', value: stats.total, Icon: CalendarDays, color: 'text-blue-400' },
                    { label: 'Confirmed', value: stats.confirmed, Icon: CheckCircle, color: 'text-green-400' },
                    { label: 'Pending Review', value: stats.pending, Icon: Clock, color: 'text-yellow-400' },
                    { label: 'Guests Confirmed', value: stats.totalGuests, Icon: Users, color: 'text-purple-400' },
                  ].map(({ label, value, Icon, color }) => (
                    <div key={label} className="glass-card rounded-2xl p-5">
                      <div className={`${color} mb-3`}><Icon className="w-5 h-5" /></div>
                      <div className="font-display text-3xl font-bold text-cream">{value}</div>
                      <div className="text-cream/50 text-xs mt-1">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                  {[
                    { label: 'Menu Items', count: menuItems.length, active: menuItems.filter(m => m.available).length, tab: 'menu' as Tab },
                    { label: 'Pending Reservations', count: stats.pending, active: null, tab: 'reservations' as Tab },
                    { label: 'Gallery Images', count: 12, active: null, tab: 'gallery' as Tab },
                  ].map(({ label, count, active, tab }) => (
                    <button
                      key={label}
                      onClick={() => setActiveTab(tab)}
                      className="glass-card rounded-2xl p-5 text-left hover:border-gold-500/40 transition-all group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-cream/60 text-sm">{label}</span>
                        <TrendingUp className="w-4 h-4 text-gold-500/50 group-hover:text-gold-500 transition-colors" />
                      </div>
                      <div className="font-display text-2xl font-bold text-cream">{count}</div>
                      {active !== null && (
                        <div className="text-xs text-cream/40 mt-1">{active} currently active</div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Recent Reservations */}
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-cream mb-5">Recent Reservations</h3>
                  <div className="space-y-3">
                    {reservations.slice(0, 3).map(r => {
                      const cfg = STATUS_CONFIG[r.status as keyof typeof STATUS_CONFIG];
                      return (
                        <div key={r.id} className="flex items-center justify-between py-3 border-b border-gold-500/10 last:border-0">
                          <div>
                            <div className="text-sm font-medium text-cream">{r.name}</div>
                            <div className="text-xs text-cream/50">{r.date} at {r.time} · {r.guests} guests</div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${cfg.color}`}>
                            {cfg.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <button onClick={() => setActiveTab('reservations')} className="mt-4 text-sm text-gold-500 hover:text-gold-400 transition-colors">
                    View all reservations →
                  </button>
                </div>
              </motion.div>
            )}

            {/* Reservations Tab */}
            {activeTab === 'reservations' && (
              <motion.div key="reservations" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mb-8">
                  <h1 className="font-display text-3xl font-bold text-cream">Reservations</h1>
                  <p className="text-cream/50 text-sm mt-1">{stats.pending} pending review</p>
                </div>

                <div className="space-y-4">
                  {reservations.map(r => {
                    const cfg = STATUS_CONFIG[r.status as keyof typeof STATUS_CONFIG];
                    const CfgIcon = cfg.Icon;
                    return (
                      <div key={r.id} className="glass-card rounded-2xl p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-cream">{r.name}</h3>
                              <span className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium border ${cfg.color}`}>
                                <CfgIcon className="w-3 h-3" /> {cfg.label}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-cream/60 mb-3">
                              <div><span className="text-cream/40 block text-xs">Phone</span>{r.phone}</div>
                              <div><span className="text-cream/40 block text-xs">Date</span>{r.date}</div>
                              <div><span className="text-cream/40 block text-xs">Time</span>{r.time}</div>
                              <div><span className="text-cream/40 block text-xs">Guests</span>{r.guests}</div>
                            </div>
                            {r.specialRequests && (
                              <div className="text-xs text-cream/50 bg-cream/5 rounded-lg px-3 py-2 border border-cream/10">
                                <span className="text-cream/40">Note: </span>{r.specialRequests}
                              </div>
                            )}
                          </div>
                          {r.status === 'pending' && (
                            <div className="flex gap-2 flex-shrink-0">
                              <button
                                onClick={() => updateReservationStatus(r.id, 'confirmed')}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-medium transition-colors"
                              >
                                <CheckCircle className="w-3.5 h-3.5" /> Confirm
                              </button>
                              <button
                                onClick={() => updateReservationStatus(r.id, 'cancelled')}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-medium transition-colors"
                              >
                                <XCircle className="w-3.5 h-3.5" /> Cancel
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Menu Tab */}
            {activeTab === 'menu' && (
              <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-cream">Menu Management</h1>
                    <p className="text-cream/50 text-sm mt-1">{menuItems.filter(m => m.available).length} of {menuItems.length} items active</p>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30" />
                    <input
                      value={searchMenu}
                      onChange={e => setSearchMenu(e.target.value)}
                      placeholder="Search menu..."
                      className="pl-9 pr-4 py-2.5 rounded-xl bg-brown-900/50 border border-gold-500/20 text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold-500/50 text-sm w-56"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredMenu.map(item => (
                    <div
                      key={item.id}
                      className={`glass-card rounded-xl p-4 flex items-center gap-4 transition-all ${!item.available ? 'opacity-50' : ''}`}
                    >
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className={item.dietType === 'veg' ? 'veg-dot' : 'non-veg-dot'} />
                          <span className="font-medium text-cream text-sm truncate">{item.name}</span>
                        </div>
                        <div className="text-xs text-cream/50 mt-0.5 capitalize">
                          {CATEGORY_INFO[item.category]?.label} · {formatPrice(item.price)}
                        </div>
                      </div>

                      {editingItem?.id === item.id ? (
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <div className="flex items-center gap-1">
                            <span className="text-cream/50 text-sm">₹</span>
                            <input
                              value={editPrice}
                              onChange={e => setEditPrice(e.target.value)}
                              type="number"
                              className="w-24 px-2 py-1.5 rounded-lg bg-brown-900 border border-gold-500/40 text-cream text-sm focus:outline-none focus:border-gold-500"
                            />
                          </div>
                          <label className="flex items-center gap-1.5 text-xs text-cream/60 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={editAvailable}
                              onChange={e => setEditAvailable(e.target.checked)}
                              className="accent-gold-500"
                            />
                            Active
                          </label>
                          <button onClick={saveEdit} className="p-1.5 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors">
                            <Save className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setEditingItem(null)} className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-gold-500 font-semibold text-sm">{formatPrice(item.price)}</span>
                          <button
                            onClick={() => toggleAvailability(item.id)}
                            className={`p-1.5 rounded-lg transition-colors ${item.available ? 'text-green-400 bg-green-400/10 hover:bg-green-400/20' : 'text-cream/30 bg-cream/5 hover:bg-cream/10'}`}
                            title={item.available ? 'Mark unavailable' : 'Mark available'}
                          >
                            {item.available ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                          <button onClick={() => startEdit(item)} className="p-1.5 rounded-lg text-gold-500/60 bg-gold-500/5 hover:bg-gold-500/15 transition-colors">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-cream">Gallery</h1>
                    <p className="text-cream/50 text-sm mt-1">Manage restaurant photos and media</p>
                  </div>
                  <button className="btn-gold text-xs py-2.5 px-5 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Image
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[
                    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=70', cat: 'Interior' },
                    { src: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=70', cat: 'Food' },
                    { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=70', cat: 'Ambiance' },
                    { src: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=70', cat: 'Food' },
                    { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=70', cat: 'Interior' },
                    { src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=70', cat: 'Food' },
                    { src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&q=70', cat: 'Events' },
                    { src: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=70', cat: 'Food' },
                  ].map((img, i) => (
                    <div key={i} className="group relative rounded-xl overflow-hidden aspect-square glass-card">
                      <Image src={img.src} alt={`Gallery ${i + 1}`} fill className="object-cover" sizes="200px" />
                      <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/60 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                        <button className="p-2 rounded-lg bg-red-500/80 text-white hover:bg-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2">
                        <span className="px-2 py-0.5 rounded-md bg-dark-bg/70 text-cream/70 text-xs">{img.cat}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
