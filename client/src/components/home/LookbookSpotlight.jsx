"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Award, ShieldCheck, HeartHandshake } from 'lucide-react';

const LookbookSpotlight = () => {
  return (
    <section className="py-24 bg-[#18181A] text-white overflow-hidden relative">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-48 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Imagery Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl bg-[#222]">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop"
                alt="ENVA Atelier Craftsmanship"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10">
                <p className="text-xs text-white/70 uppercase tracking-widest font-semibold mb-1">
                  Milan Atelier & Archive
                </p>
                <p className="text-sm font-serif italic text-white/90">
                  "Every garment is draped on live forms to ensure movement that feels natural, sensual, and completely unforced."
                </p>
              </div>
            </div>

            {/* Overlapping small preview card */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 z-20 w-48 rounded-2xl overflow-hidden border-4 border-[#18181A] shadow-2xl bg-black">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop"
                alt="Silk Detail"
                className="w-full h-56 object-cover"
              />
              <div className="p-3 bg-white text-black text-center">
                <span className="text-[10px] uppercase font-bold tracking-widest">28 Momme Silk</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-[#D4AF37] uppercase mb-4 font-bold">
              <Sparkles size={12} />
              The Atelier Philosophy
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal leading-[1.12] mb-6 text-white">
              Quiet Luxury, <br />
              Heirloom Craft.
            </h2>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed font-light mb-8">
              We reject the frenzy of seasonal micro-trends. Instead, ZYRA crafts limited capsule releases sculpted from certified organic mulberry silks, fine-spun cashmere, and Italian double-faced wools—garments meant to be cherished for decades.
            </p>

            {/* 3 Value Points */}
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#D4AF37] flex-shrink-0 mt-1">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-1">
                    Zero Compromise on Silk Grade
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    Sourced exclusively from traditional organic sericulture farms with OEKO-TEX certified botanical dyeing.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#D4AF37] flex-shrink-0 mt-1">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-1">
                    Micro-Batch Production
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    Only 50 to 100 numbered pieces per silhouette to preserve rarity and completely eliminate textile waste.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#D4AF37] flex-shrink-0 mt-1">
                  <HeartHandshake size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-1">
                    Private Stylist Concierge
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    Personalized virtual fitting consultations and custom sizing adjustments direct with our team.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="bg-white text-black hover:bg-[#F4F1EA] px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase shadow-xl transition-all flex items-center gap-2"
              >
                <span>Read The Full Story</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/shop"
                className="border border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full text-xs font-semibold tracking-[0.15em] uppercase transition-all"
              >
                Explore Capsule
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LookbookSpotlight;
