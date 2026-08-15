"use client";
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Package, 
  Lock, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  LogOut, 
  ArrowRight,
  Truck,
  Sparkles,
  Save,
  KeyRound,
  ExternalLink,
  ChevronRight,
  Headphones,
  Check,
  AlertCircle
} from 'lucide-react';
import { message, Spin } from 'antd';
import authService from '@/services/authService';
import orderService from '@/services/orderService';

const ProfilePage = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'orders' | 'security'

  // Initial & Form State for Change Detection
  const [initialProfile, setInitialProfile] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [savingProfile, setSavingProfile] = useState(false);

  // Change Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const initProfile = async () => {
      const token = typeof window !== 'undefined' 
        ? (localStorage.getItem('userToken') || localStorage.getItem('adminToken') || localStorage.getItem('token') || localStorage.getItem('adminKey')) 
        : null;

      if (!token) {
        message.warning('Please sign in to access your profile.');
        router.push('/login?redirect=/profile');
        return;
      }

      try {
        const [profileRes, ordersRes] = await Promise.all([
          authService.getProfile().catch(() => null),
          orderService.getMyOrders().catch(() => null)
        ]);

        if (profileRes?.success && profileRes.user) {
          const loadedData = {
            name: profileRes.user.name || '',
            phone: profileRes.user.phone || '',
            address: profileRes.user.address || ''
          };
          setUser(profileRes.user);
          setProfileForm(loadedData);
          setInitialProfile(loadedData);
        } else {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            const parsed = JSON.parse(storedUser);
            const loadedData = {
              name: parsed.name || '',
              phone: parsed.phone || '',
              address: parsed.address || ''
            };
            setUser(parsed);
            setProfileForm(loadedData);
            setInitialProfile(loadedData);
          }
        }

        if (ordersRes?.success && Array.isArray(ordersRes.data)) {
          setOrders(ordersRes.data);
        }
      } catch (err) {
        console.error('Profile initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initProfile();
  }, [router]);

  // Validation: Check if anything has actually changed
  const isProfileChanged = 
    profileForm.name.trim() !== (initialProfile.name || '').trim() ||
    profileForm.phone.trim() !== (initialProfile.phone || '').trim() ||
    profileForm.address.trim() !== (initialProfile.address || '').trim();

  const isProfileValid = profileForm.name.trim().length >= 2 && isProfileChanged;

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!isProfileValid) return;

    setSavingProfile(true);
    try {
      const res = await authService.updateProfile(profileForm);
      if (res?.success && res.user) {
        const updatedData = {
          name: res.user.name || '',
          phone: res.user.phone || '',
          address: res.user.address || ''
        };
        setUser(res.user);
        setProfileForm(updatedData);
        setInitialProfile(updatedData);
        localStorage.setItem('user', JSON.stringify(res.user));
        window.dispatchEvent(new Event('authChange'));
        message.success('Profile details updated successfully.');
      } else {
        message.error(res?.message || 'Failed to update profile.');
      }
    } catch (err) {
      console.error('Update profile error:', err);
      message.error(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  // Password validation: All filled, min 6 chars, match
  const isPasswordValid = 
    passwordForm.currentPassword.trim().length > 0 &&
    passwordForm.newPassword.length >= 6 &&
    passwordForm.newPassword === passwordForm.confirmPassword;

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!isPasswordValid) return;

    setSavingPassword(true);
    try {
      const res = await authService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });

      if (res?.success) {
        message.success('Password changed successfully.');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        message.error(res?.message || 'Failed to change password.');
      }
    } catch (err) {
      console.error('Change password error:', err);
      message.error(err.response?.data?.message || 'Failed to change password. Check your current password.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('adminKey');
    window.dispatchEvent(new Event('authChange'));
    message.success('Logged out successfully.');
    router.push('/');
  };

  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex flex-col justify-between pt-28">
        <Navbar />
        <div className="py-32 flex flex-col items-center justify-center space-y-3">
          <Spin size="large" />
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Loading your ZYRA profile...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] font-sans text-enva-text pt-24 sm:pt-28 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 flex-1">
        
        {/* Breadcrumb Navigation & Top Greeting */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8E2D6] pb-6">
          <div>
            <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-2">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <span>/</span>
              <span className="text-black font-semibold">Account Dashboard</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-black tracking-tight">
              Welcome, {user?.name?.split(' ')[0] || 'Client'}
            </h1>
            <p className="text-xs text-gray-500 font-light mt-1">
              Manage your personal atelier details, active fulfillment tracking, and security settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FAF8F5] text-black border border-[#E0D8CA] shadow-2xs">
              <Sparkles size={13} className="text-amber-600" />
              ZYRA Atelier Patron
            </span>
          </div>
        </div>

        {/* 2-Column Split Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sidebar Profile Navigation (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Card 1: User Identity Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] text-center">
              <div className="relative inline-block mb-3">
                <div className="w-20 h-20 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-serif text-2xl font-bold shadow-md ring-4 ring-[#FAF8F5] mx-auto">
                  {user?.name ? user.name[0].toUpperCase() : 'Z'}
                </div>
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center text-white" title="Active">
                  <Check size={10} strokeWidth={3} />
                </span>
              </div>

              <h2 className="text-xl font-serif font-bold text-black">{user?.name || 'Customer Account'}</h2>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{user?.email}</p>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-2 pt-5 mt-5 border-t border-gray-100">
                <div className="p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Orders</span>
                  <span className="text-sm font-bold text-black font-sans">{orders.length}</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Active</span>
                  <span className="text-sm font-bold text-black font-sans">{activeOrdersCount}</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Privilege</span>
                  <span className="text-xs font-bold text-black font-sans">VIP</span>
                </div>
              </div>
            </div>

            {/* Card 2: Luxury Sidebar Menu */}
            <div className="bg-white rounded-3xl p-3 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-1">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'details'
                    ? 'bg-black text-white font-bold shadow-xs'
                    : 'text-gray-700 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <User size={15} />
                  <span>Personal Details</span>
                </div>
                <ChevronRight size={14} className={activeTab === 'details' ? 'text-white' : 'text-gray-400'} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-black text-white font-bold shadow-xs'
                    : 'text-gray-700 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package size={15} />
                  <span>Order History ({orders.length})</span>
                </div>
                <ChevronRight size={14} className={activeTab === 'orders' ? 'text-white' : 'text-gray-400'} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'security'
                    ? 'bg-black text-white font-bold shadow-xs'
                    : 'text-gray-700 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <KeyRound size={15} />
                  <span>Security & Password</span>
                </div>
                <ChevronRight size={14} className={activeTab === 'security' ? 'text-white' : 'text-gray-400'} />
              </button>

              <div className="pt-2 border-t border-gray-100 mt-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Card 3: Concierge Assistance Card */}
            <div className="bg-[#FAF8F5] rounded-3xl p-5 border border-[#E8E2D6]">
              <div className="flex items-center gap-2 mb-2 text-black font-serif font-bold text-sm">
                <Headphones size={16} />
                <span>Concierge Styling</span>
              </div>
              <p className="text-xs text-gray-500 font-light leading-relaxed mb-3">
                Need bespoke sizing consultations or urgent order modifications?
              </p>
              <Link href="/contact" className="text-xs font-bold uppercase tracking-wider text-black underline flex items-center gap-1">
                <span>Contact Atelier Stylist</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right Column: Main Dynamic Content Workspace (8 Cols) */}
          <div className="lg:col-span-8">
            
            {/* TAB 1: Personal Details Form */}
            {activeTab === 'details' && (
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-8">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-black mb-1">Personal Details</h3>
                  <p className="text-xs text-gray-500 font-light">Update your patron contact information and preferred delivery destination.</p>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  {/* Identity Group */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C827A] block">
                      Atelier Identity
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1.5">Full Name *</label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            placeholder="e.g. Mhd Shahal"
                            className="w-full h-12 pl-10 pr-4 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all outline-none"
                          />
                          <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1.5">Email Address</label>
                        <div className="relative">
                          <input
                            type="email"
                            disabled
                            value={user?.email || ''}
                            className="w-full h-12 pl-10 pr-10 rounded-2xl border border-gray-200 text-xs bg-gray-100 text-gray-500 cursor-not-allowed font-mono outline-none"
                          />
                          <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <CheckCircle2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600" />
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 block">Locked for security and order verification</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact & Shipping Group */}
                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C827A] block">
                      Dispatch & Shipping Info
                    </span>

                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1.5">Phone Number (For Order Tracking SMS)</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full h-12 pl-10 pr-4 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all outline-none"
                        />
                        <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1.5">Preferred Delivery Address</label>
                      <div className="relative">
                        <textarea
                          rows={3}
                          value={profileForm.address}
                          onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                          placeholder="House/Apartment number, Street, City, State, PIN Code..."
                          className="w-full p-4 pl-10 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all resize-none outline-none"
                        />
                        <MapPin size={15} className="absolute left-3.5 top-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Action Button with Validation State */}
                  <div className="pt-2 flex items-center gap-4">
                    <button
                      type="submit"
                      disabled={!isProfileValid || savingProfile}
                      className={`px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 ${
                        isProfileValid && !savingProfile
                          ? 'bg-black hover:bg-[#262626] text-white shadow-xs cursor-pointer active:scale-95'
                          : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <Save size={14} />
                      <span>
                        {savingProfile 
                          ? 'Saving Changes...' 
                          : isProfileChanged 
                            ? 'Save Profile Changes' 
                            : 'No Changes to Save'}
                      </span>
                    </button>

                    {isProfileChanged && (
                      <span className="text-[11px] text-amber-600 font-medium animate-pulse">
                        ● Unsaved modifications
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* TAB 2: Order History */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-black mb-1">Purchases & Timeline</h3>
                    <p className="text-xs text-gray-500 font-light">Real-time status updates and order archive.</p>
                  </div>

                  <Link href="/orders">
                    <button className="bg-black hover:bg-[#262626] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2">
                      <span>Full Live Stepper Tracker</span>
                      <ExternalLink size={13} />
                    </button>
                  </Link>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-2xs">
                    <Package size={36} className="text-gray-300 mx-auto mb-3" />
                    <h4 className="text-lg font-serif font-bold text-black mb-1">No Orders Found</h4>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">Discover our latest silk coordinates, gowns, and tailoring.</p>
                    <Link href="/shop">
                      <button className="bg-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer">
                        Browse Collections
                      </button>
                    </Link>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div 
                      key={order.id || order._id} 
                      className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-black">{order.orderId || `#ORD-${order.id}`}</span>
                          <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                            order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            order.status === 'Shipped' ? 'bg-cyan-50 text-cyan-700 border border-cyan-200' :
                            order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {order.status || 'Processing'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">
                          Placed on {new Date(order.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                        <p className="text-sm font-bold text-black font-sans">
                          Total Amount: ₹{(order.total_amount || 0).toLocaleString('en-IN')}
                        </p>
                      </div>

                      <Link href="/orders">
                        <button className="px-5 py-2.5 rounded-full bg-[#FAF8F5] hover:bg-black hover:text-white border border-[#E8E2D6] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer">
                          <span>View Timeline</span>
                          <ChevronRight size={13} />
                        </button>
                      </Link>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: Security & Password */}
            {activeTab === 'security' && (
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-6 max-w-2xl">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-black mb-1">Account Security</h3>
                  <p className="text-xs text-gray-500 font-light">Change your login password to keep your atelier orders and account protected.</p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1.5">Current Password *</label>
                    <div className="relative">
                      <input
                        type="password"
                        required
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        placeholder="Enter your current password"
                        className="w-full h-12 pl-10 pr-4 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all outline-none"
                      />
                      <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1.5">New Password *</label>
                      <div className="relative">
                        <input
                          type="password"
                          required
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                          placeholder="Min 6 characters"
                          className="w-full h-12 pl-10 pr-4 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all outline-none"
                        />
                        <KeyRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1.5">Confirm New Password *</label>
                      <div className="relative">
                        <input
                          type="password"
                          required
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          placeholder="Repeat new password"
                          className="w-full h-12 pl-10 pr-4 rounded-2xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-black/5 text-xs bg-gray-50/60 focus:bg-white transition-all outline-none"
                        />
                        <KeyRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  {passwordForm.newPassword && passwordForm.confirmPassword && passwordForm.newPassword !== passwordForm.confirmPassword && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={12} />
                      <span>New passwords do not match</span>
                    </p>
                  )}

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={!isPasswordValid || savingPassword}
                      className={`px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 ${
                        isPasswordValid && !savingPassword
                          ? 'bg-black hover:bg-[#262626] text-white shadow-xs cursor-pointer active:scale-95'
                          : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <Lock size={14} />
                      <span>{savingPassword ? 'Updating Password...' : 'Update Password'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;
