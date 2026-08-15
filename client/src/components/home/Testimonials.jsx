"use client";
import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { DUMMY_TESTIMONIALS, PRESS_ACCOLADES } from '../../data/dummyProducts';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? DUMMY_TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TESTIMONIALS.length);
  };

  const activeReview = DUMMY_TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 bg-[#FAF8F5] border-t border-[#E8E4DC]">
      {/* Press Accolades Grid */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-gray-500">
            As Featured In
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center text-center">
          {PRESS_ACCOLADES.map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-[#E8E2D8] shadow-sm flex flex-col items-center justify-center">
              <span className="text-2xl md:text-3xl font-serif font-bold tracking-widest text-[#1A1A1A] mb-2">
                {item.outlet}
              </span>
              <p className="text-xs text-gray-500 font-serif italic line-clamp-2">
                {item.quote}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Collector Testimonials */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-gray-500 uppercase mb-3 font-bold">
            <Sparkles size={12} className="text-[#A88B52]" />
            Private Collector Reflections
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] font-normal tracking-tight">
            Loved by Discerning Women
          </h2>
        </div>

        {/* Featured Testimonial Card */}
        <div className="relative bg-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl border border-[#E8E2D8] overflow-hidden">
          <Quote className="absolute top-8 right-8 text-[#F0EBE1] w-24 h-24 -z-0 opacity-80 pointer-events-none" />

          <div className="relative z-10">
            {/* Stars */}
            <div className="flex items-center gap-1.5 mb-6">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
              ))}
              <span className="text-xs uppercase font-bold tracking-wider text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full ml-3 flex items-center gap-1">
                <CheckCircle2 size={12} />
                Verified Acquisition
              </span>
            </div>

            {/* Quote text */}
            <blockquote className="text-lg sm:text-xl md:text-2xl font-serif text-[#1A1A1A] leading-relaxed mb-8">
              "{activeReview.quote}"
            </blockquote>

            {/* Author Profile & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]"
                />
                <div>
                  <h4 className="text-base font-serif font-bold text-black">
                    {activeReview.author}
                  </h4>
                  <p className="text-xs text-gray-500 font-light">
                    {activeReview.title} • <span className="text-gray-700 font-normal">{activeReview.city}</span>
                  </p>
                  <p className="text-[11px] text-[#A88B52] uppercase font-semibold tracking-wider mt-0.5">
                    Acquired: {activeReview.product}
                  </p>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center gap-3 self-end sm:self-center">
                <button
                  type="button"
                  onClick={prevReview}
                  className="p-3 rounded-full border border-gray-200 hover:bg-black hover:text-white transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-xs font-mono text-gray-400">
                  0{currentIndex + 1} / 0{DUMMY_TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  onClick={nextReview}
                  className="p-3 rounded-full border border-gray-200 hover:bg-black hover:text-white transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
