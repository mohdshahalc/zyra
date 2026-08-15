"use client";
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Scissors, 
  ArrowRight, 
  BookOpen, 
  Layers 
} from 'lucide-react';

const AboutPage = () => {
  const leadership = [
    {
      name: "Aria Chen",
      role: "Founder & Creative Director",
      bio: "Former Parisian couture designer with 14 years shaping modern minimal luxury.",
      image: "/Images/about1.jpg"
    },
    {
      name: "Elena Rostova",
      role: "Head of Atelier Patternmaking",
      bio: "Master artisan specializing in drape architectures and bespoke tailored silhouettes.",
      image: "/Images/about2.jpg"
    },
    {
      name: "Devika Nair",
      role: "Textile Sourcing & Sustainability",
      bio: "Curates ethically hand-loomed Mulberry silks and chemical-free linen fibres.",
      image: "/Images/about3.jpg"
    }
  ];

  const milestones = [
    { year: "2019", title: "Atelier Genesis", desc: "Founded with a capsule collection of 12 bespoke silk dresses in New Delhi." },
    { year: "2021", title: "Sustainable Sourcing", desc: "Transitioned to 100% certified organic Mulberry silks and Belgian linens." },
    { year: "2024", title: "Global Flagship Launch", desc: "Serving luxury couture clients across 30+ countries with custom sizing." },
    { year: "2026", title: "Digital Haute Couture", desc: "Instant size-stock reservations and concierge atelier tracking." }
  ];

  const materials = [
    {
      title: "Pure Mulberry Silk",
      desc: "Ethically harvested from certified heritage sericultures. Provides a weightless drape, radiant luster, and natural temperature regulation.",
      image: "/Images/about-process-silk.jpg",
      tag: "Grade 6A Raw Silk"
    },
    {
      title: "Nepali Cashmere",
      desc: "Combed by hand to preserve the finest ultra-soft fibers, yielding enduring warmth, plush softness, and heirloom longevity.",
      image: "/Images/category-coords.jpg",
      tag: "100% Hand-Spun"
    },
    {
      title: "Belgian Flax Linen",
      desc: "Grown sustainably along European river basins. Breathable, textured, and stone-washed for immediate effortless elegance.",
      image: "/Images/category-dresses.jpg",
      tag: "Zero-Pesticide"
    }
  ];

  const journalStories = [
    {
      tag: "Sustainability",
      title: "The Future of Circular Luxury & Zero-Waste Patternmaking",
      desc: "How ZYRA eliminates textile offcuts through precision 3D drape architectural cutting.",
      image: "/Images/hero-luxury.jpg",
      readTime: "4 min read"
    },
    {
      tag: "Behind The Atelier",
      title: "Handcrafting The Autumn Silhouette: Silk & Cashmere",
      desc: "Inside our New Delhi atelier as master tailors calibrate pattern grading for sizes S through XXL.",
      image: "/Images/c1.jpg",
      readTime: "5 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F6F0] font-sans text-enva-text pt-24 sm:pt-28 flex flex-col justify-between">
      <Navbar />

      <main className="w-full flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C827A] block mb-3">
            The ZYRA Heritage
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-black font-normal max-w-3xl mx-auto leading-tight mb-6">
            Quiet Luxury, Vocal Values & Timeless Silhouette.
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed font-light mb-10">
            Founded on the principle that true elegance requires no loud logos, ZYRA crafts heirloom-grade couture garments celebrating feminine grace, architectural tailoring, and sustainable luxury.
          </p>

          {/* Hero Banner Image */}
          <div className="relative rounded-3xl overflow-hidden aspect-[16/8] sm:aspect-[21/9] bg-[#EFE8DC] border border-[#E8E2D6] shadow-sm">
            <img 
              src="/Images/about-philosophy.jpg" 
              alt="ENVA Atelier Workshop" 
              className="w-full h-full object-cover object-center"
              onError={(e) => { e.target.src = '/Images/hero-luxury.jpg'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-left text-white">
              <span className="text-[10px] uppercase tracking-widest text-[#E0D8C8] block font-bold">Atelier Workshop</span>
              <h3 className="text-xl sm:text-2xl font-serif">Where Precision Meets Passion</h3>
            </div>
          </div>
        </section>

        {/* Philosophy & Pillars */}
        <section className="bg-white py-16 sm:py-24 border-y border-[#E8E2D6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C827A] block">
                  Design Philosophy
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-black leading-tight">
                  Heirlooms Designed for Generations, Not Seasons.
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light pt-2">
                  Every ZYRA piece undergoes up to 40 hours of artisanal hand-cutting, drape matching, and bespoke seam finishing. We reject disposable fast fashion in favour of everlasting silhouettes.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <Scissors size={20} className="text-black mb-3" />
                  <h4 className="text-sm font-serif font-bold text-black mb-1.5">Artisanal Tailoring</h4>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    Custom pattern grading for sizes S through XXL to ensure an immaculate, flattering fit for every silhouette.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <Leaf size={20} className="text-black mb-3" />
                  <h4 className="text-sm font-serif font-bold text-black mb-1.5">100% Ethical Fabrics</h4>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    Natural Mulberry silk, Belgian flax linen, and organic botanical dyes sourced from certified sustainable mills.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <ShieldCheck size={20} className="text-black mb-3" />
                  <h4 className="text-sm font-serif font-bold text-black mb-1.5">Fair-Wage Craft</h4>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    Empowering master artisans with fair living wages, healthcare, and safe studio working conditions.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D6]">
                  <Sparkles size={20} className="text-black mb-3" />
                  <h4 className="text-sm font-serif font-bold text-black mb-1.5">Limited Editions</h4>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    Small-batch production drops to prevent textile waste and maintain authentic rarity for our patrons.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Artisanal Craftsmanship & Textile Science */}
        <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C827A] block mb-2">
              The Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-black">Artisanal Craftsmanship</h2>
            <p className="text-xs text-gray-500 max-w-lg mx-auto mt-2 font-light">
              We source raw natural fibers directly from traditional agrarian co-operatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {materials.map((mat, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-2xs group">
                <div className="relative aspect-[4/3] bg-[#EFE8DC] overflow-hidden">
                  <img 
                    src={mat.image} 
                    alt={mat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => { e.target.src = '/Images/about-philosophy.jpg'; }}
                  />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {mat.tag}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-2">{mat.title}</h4>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">{mat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Milestone Timeline */}
        <section className="bg-white py-16 sm:py-24 border-y border-[#E8E2D6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="text-center mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C827A] block mb-2">
                Our Journey
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-black">A Legacy in the Making</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {milestones.map((m, idx) => (
                <div key={idx} className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E8E2D6] shadow-2xs">
                  <span className="font-mono text-xl font-bold text-black block mb-2">{m.year}</span>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-1.5">{m.title}</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The ENVA Journal Section */}
        <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3 border-b border-[#E8E2D6] pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C827A] block mb-1">
                Editorial Insights
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-black">The ZYRA Journal</h2>
            </div>
            <Link 
              href="/shop" 
              className="text-xs font-bold uppercase tracking-wider text-black hover:underline inline-flex items-center gap-1.5"
            >
              <span>Explore Collection Pieces</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {journalStories.map((story, idx) => (
              <div 
                key={idx} 
                className="relative rounded-3xl overflow-hidden aspect-[16/10] bg-[#1A1A1A] group border border-[#E8E2D6] shadow-sm cursor-pointer"
              >
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.target.src = '/Images/hero-luxury.jpg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase font-bold tracking-widest bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[#E0D8C8]">
                      {story.tag}
                    </span>
                    <span className="text-[10px] text-gray-300 font-light">• {story.readTime}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif leading-snug">{story.title}</h3>
                  <p className="text-xs text-gray-300 font-light line-clamp-2">{story.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Creative Leadership */}
        <section className="bg-white py-16 sm:py-24 border-t border-[#E8E2D6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="text-center mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C827A] block mb-2">
                The Artisans
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-black">Meet Our Creative Atelier</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {leadership.map((member, idx) => (
                <div key={idx} className="bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#E8E2D6] group">
                  <div className="aspect-[3/4] bg-[#EFE8DC] overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.src = '/Images/about1.jpg'; }}
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h4 className="text-base font-serif font-bold text-black mb-1">{member.name}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#8C827A] block mb-2.5">
                      {member.role}
                    </span>
                    <p className="text-xs text-gray-600 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 sm:py-20 text-center max-w-4xl mx-auto px-4">
          <h3 className="text-2xl sm:text-3xl font-serif text-black mb-4">Discover the Latest Atelier Collection</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto mb-6">
            Handcrafted with organic silk, pure linen, and signature tailored cuts.
          </p>
          <Link href="/shop">
            <button className="bg-black hover:bg-[#262626] text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm cursor-pointer inline-flex items-center gap-2">
              <span>Explore Collections</span>
              <ArrowRight size={14} />
            </button>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
