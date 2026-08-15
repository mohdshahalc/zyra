"use client";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import categoryService from '../../services/categoryService';
import { getImageUrl } from '../../utils/imageHelper';
import { DUMMY_CATEGORIES } from '../../data/dummyProducts';

const Categories = () => {
  const [categories, setCategories] = useState(DUMMY_CATEGORIES.slice(0, 4));

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAllCategories();
        if (response.success && response.data?.length > 0) {
          setCategories(response.data.slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-3 font-semibold">
          Curated Selection
        </p>
        <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] font-normal">
          Browse Our Categories
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            href={`/shop?category=${encodeURIComponent(category.name)}`}
            key={category._id || category.id}
            className="group flex flex-col cursor-pointer"
          >
            <div className="relative overflow-hidden mb-3.5 bg-[#EFE8DC] aspect-[3/4] rounded-2xl flex items-center justify-center p-6 transition-all duration-500 ease-out group-hover:bg-[#E7DFC0] group-hover:shadow-sm">
              <img
                src={getImageUrl(category.image)}
                alt={category.name}
                className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-108"
                onError={(e) => {
                  e.target.src = '/Images/western.png';
                }}
              />
            </div>
            <div className="text-center">
              <h3 className="text-base font-serif font-medium text-black group-hover:text-gray-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-gray-500 font-light mt-0.5">
                {category.itemCount || 12} Products
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
