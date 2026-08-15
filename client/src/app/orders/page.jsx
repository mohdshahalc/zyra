"use client";
import React, { useState, useEffect } from 'react';
import { Spin } from 'antd';
import { 
  Package, 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Phone,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import orderService from '@/services/orderService';
import { getImageUrl } from '@/utils/imageHelper';

const TRACKING_STEPS = [
  {
    name: 'Processing',
    title: 'Order Placed',
    sub: 'Atelier Tailoring & Packing',
    icon: Package
  },
  {
    name: 'Shipped',
    title: 'Dispatched',
    sub: 'In Transit via Express Courier',
    icon: Truck
  },
  {
    name: 'Delivered',
    title: 'Delivered',
    sub: 'Arrived at Destination',
    icon: CheckCircle2
  }
];

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = typeof window !== 'undefined' 
      ? (localStorage.getItem('userToken') || localStorage.getItem('adminToken') || localStorage.getItem('token') || localStorage.getItem('adminKey')) 
      : null;
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    
    if (token) {
      setIsLoggedIn(true);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {}
      }
      fetchOrders();
    } else {
      setIsLoggedIn(false);
      setLoading(false);
    }
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getMyOrders();
      if (res?.success && res.data) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Error fetching my orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
            <CheckCircle2 size={13} />
            Delivered
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/80 shadow-2xs">
            <Truck size={13} />
            Shipped
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200/80 shadow-2xs">
            <XCircle size={13} />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
            <Clock size={13} />
            Processing
          </span>
        );
    }
  };

  const getStepIndex = (status) => {
    if (status === 'Cancelled') return -1;
    if (status === 'Delivered') return 2;
    if (status === 'Shipped') return 1;
    return 0; // Processing
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex flex-col justify-between pt-24 sm:pt-28 font-sans">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-[11px] uppercase tracking-widest text-gray-400 mb-2">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <span className="text-black font-semibold">My Orders</span>
          </nav>
          <h1 className="text-3xl font-serif font-bold text-black tracking-tight">Order History</h1>
          <p className="text-xs text-gray-500 mt-1">
            Track and view live fulfillment updates for your atelier purchases.
          </p>
        </div>

        {!isLoggedIn ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] max-w-md mx-auto my-12">
            <div className="w-16 h-16 bg-[#F5F1E9] rounded-full flex items-center justify-center mx-auto mb-4 text-black">
              <Package size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-serif font-bold text-black mb-2">Please Sign In</h3>
            <p className="text-xs text-gray-500 mb-6">
              Sign in to your ZYRA account to review your active orders and track shipments.
            </p>
            <Link href="/login?redirect=/orders">
              <button className="bg-black hover:bg-gray-800 text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm cursor-pointer">
                Sign In to View Orders
              </button>
            </Link>
          </div>
        ) : loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3">
            <Spin size="large" />
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Retrieving your atelier orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] max-w-md mx-auto my-12">
            <div className="w-16 h-16 bg-[#F5F1E9] rounded-full flex items-center justify-center mx-auto mb-4 text-black">
              <ShoppingBag size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-serif font-bold text-black mb-2">No Orders Yet</h3>
            <p className="text-xs text-gray-500 mb-6">
              You haven't placed any orders yet. Discover our signature luxury collections.
            </p>
            <Link href="/shop">
              <button className="bg-black hover:bg-gray-800 text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm cursor-pointer">
                Explore Collections
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => {
              const currentStep = getStepIndex(order.status || 'Processing');
              const isCancelled = order.status === 'Cancelled';

              return (
                <div 
                  key={order.id || order._id} 
                  className="bg-white rounded-3xl border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden transition-all hover:shadow-md"
                >
                  {/* Order Top Bar with Live Read-Only Status Display */}
                  <div className="bg-[#FAF8F5] px-6 py-4 border-b border-[#E8E2D6] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Order Reference</span>
                        <span className="font-mono text-xs font-bold text-black">{order.orderId || `#ORD-${order.id}`}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Date Placed</span>
                        <span className="text-xs text-gray-700 font-medium">
                          {new Date(order.created_at || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Total Amount</span>
                        <span className="text-xs font-bold text-black font-sans">
                          ₹{(order.total_amount || 0).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge (Read-Only) */}
                    <div>
                      {getStatusBadge(order.status || 'Processing')}
                    </div>
                  </div>

                  {/* High-End Visual Fulfillment Status Tracker */}
                  {!isCancelled ? (
                    <div className="px-5 sm:px-8 pt-6 pb-4">
                      <div className="bg-[#FAF8F5] border border-[#EAE3D5] rounded-3xl p-5 sm:p-7">
                        
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C827A]">
                            Fulfillment Journey
                          </span>
                          <span className="text-xs font-semibold text-black">
                            {currentStep === 0 && '⚡ Currently in Atelier Preparation'}
                            {currentStep === 1 && '🚚 Dispatched with Express Courier'}
                            {currentStep === 2 && '✓ Delivered Successfully'}
                          </span>
                        </div>

                        {/* Progress Stepper Bar */}
                        <div className="relative flex items-center justify-between max-w-xl mx-auto py-2">
                          
                          {/* Background Track Line */}
                          <div className="absolute top-1/2 left-8 right-8 h-1 bg-[#E4DDD0] -translate-y-1/2 z-0 rounded-full" />
                          
                          {/* Active Filled Progress Line */}
                          <div 
                            className="absolute top-1/2 left-8 h-1 bg-black -translate-y-1/2 z-0 rounded-full transition-all duration-700 ease-out shadow-xs"
                            style={{
                              width: currentStep === 0 ? '0%' : currentStep === 1 ? '50%' : '100%'
                            }}
                          />

                          {/* Stepper Nodes */}
                          {TRACKING_STEPS.map((step, idx) => {
                            const isPassed = currentStep >= idx;
                            const isCurrent = currentStep === idx;
                            const IconComponent = step.icon;

                            return (
                              <div key={step.name} className="relative z-10 flex flex-col items-center">
                                {/* Circle Node */}
                                <div 
                                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                    isPassed
                                      ? 'bg-black text-white ring-4 ring-black/10 shadow-sm'
                                      : 'bg-white text-gray-400 border-2 border-[#E0D8CA]'
                                  } ${isCurrent ? 'scale-110 ring-4 ring-black/20' : ''}`}
                                >
                                  <IconComponent size={16} strokeWidth={isPassed ? 2.2 : 1.8} />
                                </div>

                                {/* Step Label & Subtitle */}
                                <div className="text-center mt-2.5">
                                  <span className={`text-[11px] uppercase font-bold tracking-wider block ${
                                    isCurrent ? 'text-black font-extrabold' : isPassed ? 'text-gray-800' : 'text-gray-400'
                                  }`}>
                                    {step.name}
                                  </span>
                                  <span className="text-[10px] text-gray-500 font-light hidden sm:block mt-0.5">
                                    {step.sub}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mx-6 my-4 p-4 bg-red-50/70 border border-red-100 rounded-2xl flex items-center justify-center gap-2 text-xs text-red-600 font-medium">
                      <XCircle size={16} />
                      <span>This order has been cancelled by administration</span>
                    </div>
                  )}

                  {/* Order Items List */}
                  <div className="p-6 space-y-4">
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-4 py-2 border-b border-gray-50 last:border-0">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-20 bg-[#EFE8DC] rounded-2xl p-1 flex items-center justify-center flex-shrink-0 border border-gray-100">
                              <img 
                                src={getImageUrl(item.product_image || item.image)} 
                                alt={item.product_name || item.name} 
                                className="w-full h-full object-contain"
                                onError={(e) => { e.target.src = '/Images/brown.png'; }}
                              />
                            </div>
                            <div>
                              <h4 className="text-sm font-serif font-bold text-black">{item.product_name || item.name || 'Bespoke Atelier Garment'}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[11px] font-bold bg-black text-white px-2 py-0.5 rounded-md font-mono">
                                  Size: {item.size || 'M'}
                                </span>
                                <span className="text-xs text-gray-500">
                                  Qty: {item.quantity}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-xs text-gray-400 block font-light">Price</span>
                            <span className="text-sm font-bold text-black font-sans">
                              ₹{((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-gray-500 italic">Item details available upon dispatch</p>
                    )}

                    {/* Order Contact Footer */}
                    {order.phone && (
                      <div className="pt-3 mt-1 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 bg-[#FCFBF9] px-4 py-2.5 rounded-xl">
                        <span className="text-[11px] text-gray-400">Order Updates Sent To:</span>
                        <div className="flex items-center gap-1.5 font-medium text-black">
                          <Phone size={12} className="text-gray-400" />
                          <span>{order.phone}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MyOrdersPage;
