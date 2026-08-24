"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { PRODUCT_TYPES } from "@/types";
import { useProducts } from "@/context/productContext";
import { Facebook, Mail, MessageCircle } from "lucide-react";

export default function Home() {
  const { products, loading } = useProducts();
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredProducts =
    selectedType === "All"
      ? products
      : products.filter((p) => p.productType === selectedType);

  // Quick Action Handlers
  const handleWhatsApp = () => {
    window.open("https://wa.me/8801716852654?text=হ্যালো,%20আমি%20প্রতিভা%20অঙ্গন%20থেকে%20পণ্য%20সম্পর্কে%20জানতে%20চাই।", "_blank");
  };

  const handleEmail = () => {
    window.location.href = "mailto:protivangan@gmail.com?subject=Inquiry%20from%20Website";
  };

  const handleFacebook = () => {
    window.open("https://www.facebook.com/profile.php?id=61593111617647", "_blank"); // Replace with your actual Facebook page URL
  };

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
            className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${selectedType === "All" ? "bg-amber-700 text-white" : "bg-white text-slate-700 border border-amber-200"
              }`}
          >
            সব পণ্য
          </button>
          {PRODUCT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${selectedType === type ? "bg-amber-700 text-white" : "bg-white text-slate-700 border border-amber-200"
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
        ) : filteredProducts.length === 0 ? (
          /* Empty State Rectangle Box */
          <div className="w-full bg-white border border-amber-200 rounded-2xl p-10 text-center shadow-sm">
            <p className="text-xl md:text-2xl font-bold font-serif text-amber-900">
              খুব শিঘ্রই নতুন প্রোডাক্ট সংযুক্ত করা হবে।
            </p>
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
      <section id="contact" className="bg-amber-900 text-white py-12 border-t border-amber-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <h3 className="text-xl font-bold font-serif mb-3 text-white">যোগাযোগ</h3>
            <p className="text-white">ঠিকানা: খুলনা, বাংলাদেশ</p>

            {/* WhatsApp */}
            <p className="text-white">
              হোয়াটসঅ্যাপ: +8801716852654{" "}
              <button onClick={handleWhatsApp} className="text-emerald-300 hover:text-emerald-200 underline ml-2 font-medium">
                (যোগাযোগ করুন)
              </button>
            </p>

            {/* Email */}
            <p className="text-white">
              ইমেইল: protivangan@gmail.com{" "}
              <button onClick={handleEmail} className="text-amber-200 hover:text-white underline ml-2 font-medium">
                (ইমেইল পাঠান)
              </button>
            </p>

            {/* Facebook */}
            <p className="text-white">
              ফেসবুক:{" "}
              <button onClick={handleFacebook} className="text-blue-300 hover:text-blue-200 underline font-medium">
                প্রতিভা অঙ্গন পেজ
              </button>
            </p>

            {/* Floating Action Buttons (Bottom-Right Vertical) */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
              {/* WhatsApp FAB */}
              <button
                onClick={handleWhatsApp}
                title="হোয়াটসঅ্যাপ"
                className="w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <MessageCircle className="w-6 h-6" />
              </button>

              {/* Email FAB */}
              <button
                onClick={handleEmail}
                title="ইমেইল"
                className="w-12 h-12 bg-amber-800 hover:bg-amber-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <Mail className="w-6 h-6" />
              </button>

              {/* Facebook FAB */}
              <button
                onClick={handleFacebook}
                title="ফেসবুক পেজ"
                className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <Facebook className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold font-serif mb-3 text-white">আমাদের মূলমন্ত্র</h3>
            <p className="italic text-white">"ঐতিহ্য ও আধুনিকতার মেলবন্ধনে নির্মিত খাঁটি বাংলাদেশি হস্তশিল্প।"</p>
          </div>
        </div>
      </section>
    </div>
  );
}