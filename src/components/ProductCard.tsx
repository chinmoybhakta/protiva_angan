"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { ChevronLeft, ChevronRight, Play, CheckCircle2 } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, setIsCartOpen } = useCart();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Normalize image and video arrays
  const images = Array.isArray(product.productImageUrls) ? product.productImageUrls.filter(Boolean) : [];
  const videos = Array.isArray(product.productYtVideoUrls) ? product.productYtVideoUrls.filter(Boolean) : [];

  // Combine media items into unified slides
  const mediaItems = [
    ...images.map((url) => ({ type: "image" as const, url })),
    ...videos.map((url) => ({ type: "video" as const, url })),
  ];

  const handleAddToCartWithAlert = () => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleBuyNow = () => {
    addToCart(product);
    setIsCartOpen(true);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlayingVideo(false);
    setCurrentIndex((prev) => (prev + 1) % mediaItems.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlayingVideo(false);
    setCurrentIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
  };

  // Helper to extract 11-digit YouTube video ID cleanly
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[1].length === 11 ? match[1] : null;
  };

  const currentMedia = mediaItems[currentIndex] || { type: "image", url: "/placeholder.jpg" };
  const ytVideoId = currentMedia.type === "video" ? getYouTubeId(currentMedia.url) : null;

  return (
    <div className="bg-white border border-amber-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between relative">
      <div>
        {/* Media Carousel Header */}
        <div className="relative h-64 w-full bg-slate-900 overflow-hidden group">
          {currentMedia.type === "image" ? (
            <Link href={`/products/${product.productID}`} className="block relative w-full h-full">
              <Image
                src={currentMedia.url}
                alt={product.productName}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          ) : isPlayingVideo && ytVideoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${ytVideoId}?autoplay=1`}
              title={product.productName}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div
              className="relative w-full h-full flex items-center justify-center cursor-pointer bg-black/40 hover:bg-black/20 transition"
              onClick={() => setIsPlayingVideo(true)}
            >
              {ytVideoId ? (
                <Image
                  src={`https://img.youtube.com/vi/${ytVideoId}/hqdefault.jpg`}
                  alt="Video thumbnail"
                  fill
                  className="object-cover opacity-80"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full bg-slate-800" />
              )}
              <div className="z-10 p-3 bg-red-600 rounded-full text-white shadow-lg transform hover:scale-110 transition">
                <Play className="w-6 h-6 fill-white" />
              </div>
            </div>
          )}

          {/* Customized Badge */}
          {product.IsCustomized && (
            <span className="absolute top-2 right-2 z-20 bg-amber-600 text-white text-xs px-2 py-1 rounded-md shadow font-medium">
              কাস্টমাইজড
            </span>
          )}

          {/* Controls for Multiple Media */}
          {mediaItems.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-white/80 hover:bg-white text-slate-800 rounded-full shadow transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-white/80 hover:bg-white text-slate-800 rounded-full shadow transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex space-x-1.5">
                {mediaItems.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentIndex ? "w-4 bg-amber-600" : "w-1.5 bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4">
          <span className="text-xs text-amber-700 bg-amber-100 px-2 py-0.5 rounded font-medium">
            {product.productType}
          </span>
          <Link href={`/products/${product.productID}`}>
            <h3 className="text-lg font-semibold text-slate-800 mt-2 line-clamp-1 hover:text-amber-800 transition">
              {product.productName}
            </h3>
          </Link>
          {product.productBio && (
            <p className="text-sm text-slate-600 mt-1 line-clamp-2">{product.productBio}</p>
          )}
          {product.productOwner && (
            <p className="text-xs text-slate-400 mt-1">কারিগর: {product.productOwner}</p>
          )}
          <p className="text-xl font-bold text-amber-900 mt-3">৳{product.productPrice}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2">
        <button
          onClick={handleAddToCartWithAlert}
          className="w-full py-2 border border-amber-600 text-amber-700 font-medium rounded-lg hover:bg-amber-50 transition text-sm"
        >
          কার্টে রাখুন
        </button>
        <button
          onClick={handleBuyNow}
          className="w-full py-2 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition text-sm"
        >
          কিনুন
        </button>
      </div>

      {/* Added to Cart Toast Alert */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-900 text-amber-50 px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-amber-700 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">আপনার প্রোডাক্টটি কার্টে সংযুক্ত করা হয়েছে।</span>
        </div>
      )}
    </div>
  );
}