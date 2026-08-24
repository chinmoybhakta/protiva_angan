"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { PRODUCT_TYPES } from "@/types";
import { useProducts } from "@/context/productContext";

export default function Home() {
  const { products, loading } = useProducts();
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredProducts =
    selectedType === "All"
      ? products
      : products.filter((p) => p.productType === selectedType);

  return (
    <div className="min-h-screen bg-amber-50/30 text-slate-800">
      <Navbar />
      <CartDrawer />

      {/* Hero / Home Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-amber-950">প্রতিভা অঙ্গন</h1>
          <p className="text-lg text-amber-900 leading-relaxed whitespace-pre-line">
            🎨 হাতে গড়া ভালোবাসায় সাজুক আপনার ঘর।{"\n"}
            ✂️ এক অনন্য নিপুণতার নাম — প্রতিভা অঙ্গন।{"\n"}
            📍 সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সহজলভ্য।{"\n"}
            📩 অর্ডার বা বিস্তারিত জানতে ইনবক্স করুন।
          </p>
        </div>
        <div className="flex-1 flex justify-center">
          <Image src="/logo.jpg" alt="Logo" width={320} height={320} className="rounded-2xl shadow-xl border-2 border-amber-300" />
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-12 border-t border-amber-200">
        <h2 className="text-2xl font-bold font-serif text-amber-900 mb-6">আমাদের পণ্যসমূহ</h2>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          <button
            onClick={() => setSelectedType("All")}
            className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${
              selectedType === "All" ? "bg-amber-700 text-white" : "bg-white text-slate-700 border border-amber-200"
            }`}
          >
            সব পণ্য
          </button>
          {PRODUCT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${
                selectedType === type ? "bg-amber-700 text-white" : "bg-white text-slate-700 border border-amber-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Loading Skeleton / State */}
        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-amber-100/50 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.productID} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-amber-900 text-amber-50 py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold font-serif mb-3">যোগাযোগ</h3>
            <p>ঠিকানা: খুলনা, বাংলাদেশ</p>
            <p>হোয়াটসঅ্যাপ: +8801716852654</p>
            <p>ইমেইল: contact@pratibhaangan.com</p>
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif mb-3">আমাদের মূলমন্ত্র</h3>
            <p className="italic">"ঐতিহ্য ও আধুনিকতার মেলবন্ধনে নির্মিত খাঁটি বাংলাদেশি হস্তশিল্প।"</p>
          </div>
        </div>
      </section>
    </div>
  );
}