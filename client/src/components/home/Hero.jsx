"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[92vh] md:min-h-screen w-full flex items-center bg-[#F4F1EA] overflow-hidden">
      {/* High-Definition Editorial Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/Images/c1.jpg" 
          alt="ZYRA Modern Silk Essentials" 
          className="w-full h-full object-cover object-right md:object-center"
          onError={(e) => {
            e.target.src = '/hero-luxury.jpg';
          }}
        />
        {/* Soft diffused gradient to ensure text readability on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4F1EA]/95 via-[#F4F1EA]/50 to-transparent md:w-3/5" />
        <div className="absolute inset-0 bg-black/5 md:hidden" />
      </div>

      {/* Hero Text Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-12 w-full pt-20 pb-16">
        <div className="max-w-xl text-[#1A1A1A]">
          {/* Season / Capsule Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-[1.5px] bg-[#1A1A1A]" />
            <p className="text-xs tracking-[0.25em] font-bold uppercase text-gray-700">
              Capsule Spotlight
            </p>
          </div>

          {/* Editorial Title */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif leading-[1.08] mb-6 font-normal tracking-tight text-[#1A1A1A]">
            The Modern <br />
            Silk Essentials
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed mb-8 max-w-md">
            Sustainable Belgian flax linen and hand-spun cashmere coordinates for every occasion.
          </p>

          {/* Call to Action Button */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-[#1A1A1A] hover:bg-black text-white px-8 sm:px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-xl rounded-none transform hover:-translate-y-0.5 cursor-pointer group"
          >
            <span>Shop Coordinates</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
