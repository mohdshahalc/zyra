"use client";
import React from 'react';
import { Sparkles, Feather, Scissors, Gift } from 'lucide-react';

const BrandValues = () => {
  const values = [
    {
      icon: Feather,
      title: "Pure Natural Fibres",
      description: "100% Grade-A Mulberry silk, traceable Mongolian cashmere & Italian organic linen."
    },
    {
      icon: Scissors,
      title: "Artisanal Atelier",
      description: "Small-batch productions with hand-finished French seams and real horn buttons."
    },
    {
      icon: Sparkles,
      title: "Bespoke Fit Consultation",
      description: "Complimentary virtual sizing guidance and bespoke alteration support."
    },
    {
      icon: Gift,
      title: "White-Glove Delivery",
      description: "Complimentary express worldwide dispatch housed in signature ZYRA gift packaging."
    }
  ];

  return (
    <section className="border-y border-[#E8E4DC] bg-[#F4F1EA] py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-start gap-4 group">
              <div className="p-3 rounded-2xl bg-white shadow-sm border border-[#E5E0D6] text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-300 flex-shrink-0">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BrandValues;
