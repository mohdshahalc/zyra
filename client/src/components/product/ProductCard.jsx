"use client";
import Link from 'next/link';
import React from 'react';
import { getImageUrl } from '../../utils/imageHelper';

const ProductCard = ({ product }) => {
  const images = product.images && product.images.length > 0 
    ? product.images.map(img => getImageUrl(img))
    : [getImageUrl(product.image)];

  const imageUrl = images[0];

  return (
    <Link href={`/product/${product._id || product.id}`} className="group flex flex-col cursor-pointer">
      {/* Product Image Container with Warm Golden Off-White Studio Backdrop */}
      <div className="relative overflow-hidden mb-2.5 sm:mb-3.5 bg-[#EFE8DC] aspect-[3/4] rounded-2xl flex items-center justify-center p-3 sm:p-6 transition-all duration-500 ease-out group-hover:bg-[#E7DFC0] group-hover:shadow-sm">
        <img 
          src={imageUrl} 
          alt={product.name} 
          className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-108"
          onError={(e) => {
            e.target.src = '/Images/brown.png';
          }}
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col space-y-0.5 sm:space-y-1 px-1">
        <h3 className="text-xs sm:text-sm font-serif font-medium text-enva-text group-hover:text-black/70 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm font-sans font-bold text-[#1A1A1A]">
          ₹{(product.price || 0).toLocaleString('en-IN')}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
