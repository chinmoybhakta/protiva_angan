"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, PhoneCall } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart, setIsCartOpen } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-40 bg-amber-50/90 backdrop-blur-md border-b border-amber-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollTo("home")}>
          <Image src="/logo.jpg" alt="প্রতিভা অঙ্গন" width={48} height={48} className="rounded-full border border-amber-400" />
          <span className="text-2xl font-bold text-amber-900 font-serif">প্রতিভা অঙ্গন</span>
        </div>

        <div className="hidden md:flex space-x-6 text-amber-800 font-medium">
          <button onClick={() => scrollTo("home")} className="hover:text-amber-600">হোম</button>
          <button onClick={() => scrollTo("products")} className="hover:text-amber-600">পণ্যসমূহ</button>
          <button onClick={() => scrollTo("contact")} className="hover:text-amber-600">যোগাযোগ</button>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}