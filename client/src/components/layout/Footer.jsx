"use client";
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#F9F6F0] border-t border-[#E8E2D6]">
      {/* Newsletter Section */}
      <div className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-4 text-[#1A1A1A] font-normal">
            Join the ZYRA Fashion Club
          </h2>
          <p className="text-gray-600 mb-8 text-xs md:text-sm font-light">
            Subscribe to receive exclusive access to new collection launches, styling tips, and private events.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-5 py-3.5 border border-[#E0D8C8] rounded-xl focus:outline-none focus:border-black bg-[#EFE8DC]/60 text-xs text-black placeholder-gray-500"
              required
            />
            <button 
              type="submit" 
              className="bg-[#1A1A1A] text-white px-7 py-3.5 text-xs font-bold tracking-widest uppercase rounded-xl hover:bg-black transition-colors shadow-sm cursor-pointer"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[10px] text-gray-400 tracking-wider uppercase">
            By subscribing you agree to our privacy policy
          </p>
        </div>
      </div>

      {/* Footer Links Section */}
      <div className="bg-[#F2ECE4] py-14 px-6 border-t border-[#E8E2D6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl sm:text-3xl font-serif tracking-[0.25em] font-bold block mb-4 text-[#1A1A1A]">
              ZYRA
            </Link>
            <p className="text-xs text-gray-600 leading-relaxed font-light">
              Curating modern luxury and timeless grace for the discerning modern woman since 2018.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-widest uppercase mb-4 text-black">Collections</h4>
            <ul className="space-y-3 text-xs text-gray-600 font-light">
              <li><Link href="/shop?category=Dresses" className="hover:text-black transition-colors">Dresses & Gowns</Link></li>
              <li><Link href="/shop?category=Outerwear" className="hover:text-black transition-colors">Outerwear & Coats</Link></li>
              <li><Link href="/shop?category=Coord" className="hover:text-black transition-colors">Coord Sets</Link></li>
              <li><Link href="/shop" className="hover:text-black transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-widest uppercase mb-4 text-black">Support</h4>
            <ul className="space-y-3 text-xs text-gray-600 font-light">
              <li><Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-black transition-colors">Atelier Care Guide</Link></li>
              <li><Link href="/contact" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/contact" className="hover:text-black transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-widest uppercase mb-4 text-black">Information</h4>
            <ul className="space-y-3 text-xs text-gray-600 font-light">
              <li><Link href="/about" className="hover:text-black transition-colors">Our Philosophy</Link></li>
              <li><Link href="/about" className="hover:text-black transition-colors">Craftsmanship</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-[#E8E2D6] flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-gray-400 uppercase gap-2">
          <p>© 2026 ZYRA LUXE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <span>NEW YORK</span>
            <span>PARIS</span>
            <span>LONDON</span>
            <span>MILAN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
