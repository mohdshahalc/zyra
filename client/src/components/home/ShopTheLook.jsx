"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import QuickViewModal from '../common/QuickViewModal';
import { DUMMY_PRODUCTS } from '../../data/dummyProducts';

const LOOK_HOTSPOTS = [
  {
    id: 'spot-1',
    top: '28%',
    left: '52%',
    productIndex: 4, // Camille Draped Organza Silk Blouse
    title: 'Camille Silk Organza Blouse',
    price: 6200
  },
  {
    id: 'spot-2',
    top: '42%',
    left: '42%',
    productIndex: 0, // Aria Silk Trench Coat
    title: 'Aria Silk Satin Trench',
    price: 14500
  },
  {
    id: 'spot-3',
    top: '72%',
    left: '48%',
    productIndex: 5, // Elena Palazzo Trouser
    title: 'Elena Pleated Palazzo Trouser',
    price: 7400
  }
];

const ShopTheLook = () => {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const handleOpenQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-[#E8E4DC]">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-gray-500 uppercase mb-3 font-bold">
          <Sparkles size={12} className="text-[#A88B52]" />
          Editorial Styling Suite
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A] font-normal tracking-tight mb-4">
          Shop The Look
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
          Tap the interactive pins on our runway styling to view coordinating pieces and assemble your signature silhouette.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F4F1EA] rounded-3xl p-6 sm:p-10 border border-[#E8E2D8]">
        {/* Left Column: Interactive Editorial Photo */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden aspect-[4/5] bg-black shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
            alt="Runway Lookbook Ensemble"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/10" />

          {/* Interactive Hotspot Pins */}
          {LOOK_HOTSPOTS.map((spot) => {
            const product = DUMMY_PRODUCTS[spot.productIndex];
            const isActive = activeHotspot === spot.id;

            return (
              <div
                key={spot.id}
                className="absolute z-20"
                style={{ top: spot.top, left: spot.left }}
              >
                {/* Pin Button */}
                <button
                  type="button"
                  onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                  className="relative group focus:outline-none"
                  aria-label={`View ${spot.title}`}
                >
                  <span className="absolute -inset-2 rounded-full bg-white/40 animate-ping" />
                  <span className={`relative w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 ${
                    isActive ? 'bg-black text-white scale-125' : 'bg-white text-black hover:scale-110'
                  }`}>
                    <Plus size={16} className={`transition-transform duration-300 ${isActive ? 'rotate-45' : ''}`} />
                  </span>
                </button>

                {/* Tooltip Card */}
                {isActive && product && (
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-gray-100 z-30 animate-fadeIn">
                    <div className="flex gap-3 items-center mb-3">
                      <div className="w-12 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={product.images?.[0]?.url || product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-serif font-semibold text-black truncate">
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 capitalize">{product.category}</p>
                        <p className="text-xs font-bold text-black mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenQuickView(product)}
                      className="w-full py-2 bg-black text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                    >
                      Quick View & Order
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Coordinate Set Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] bg-white px-3 py-1.5 rounded-full inline-block mb-3 border border-[#E8E2D8]">
              Ensemble AW25-LOOK-08
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-medium text-black mb-3">
              The Sand & Silk Evening Silhouette
            </h3>
            <p className="text-xs md:text-sm text-gray-600 font-light leading-relaxed mb-6">
              A curated harmony of pure 28mm champagne silk satin trench worn over sheer organza blouse and tailored high-waist palazzo trousers.
            </p>

            {/* List of 3 matching items */}
            <div className="space-y-3">
              {LOOK_HOTSPOTS.map((spot) => {
                const product = DUMMY_PRODUCTS[spot.productIndex];
                if (!product) return null;

                return (
                  <div
                    key={spot.id}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#E8E2D8] hover:border-black transition-colors cursor-pointer"
                    onClick={() => handleOpenQuickView(product)}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0]?.url || product.image}
                        alt={product.name}
                        className="w-12 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <h5 className="text-xs font-serif font-semibold text-black">{product.name}</h5>
                        <span className="text-xs font-bold text-gray-700">₹{product.price.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="p-2 rounded-xl bg-[#F4F1EA] hover:bg-black hover:text-white transition-colors text-xs"
                      title="Quick View"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E8E2D8] flex items-center justify-between">
            <div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Complete 3-Piece Ensemble</span>
              <p className="text-base font-serif font-bold text-black">₹28,100 <span className="text-xs text-[#2E7D32] font-normal">(Complimentary Styling Included)</span></p>
            </div>
            <Link
              href="/shop"
              className="bg-black text-white hover:bg-gray-800 px-5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors"
            >
              Shop Look
            </Link>
          </div>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => {
          setIsQuickViewOpen(false);
          setQuickViewProduct(null);
        }}
      />
    </section>
  );
};

export default ShopTheLook;
