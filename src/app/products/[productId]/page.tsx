"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { Play, ChevronDown, ChevronUp, ShoppingBag, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useProducts } from "@/context/productContext";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { products, loading: productsLoading } = useProducts();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Get product ID from URL params
  const rawProductId = typeof params?.productId === "string" ? params.productId : "";

  useEffect(() => {
    if (products.length > 0 && rawProductId) {
      // Match product by productID from context cache
      const matchedProduct = products.find(
        (p) => String(p.productID).trim() === String(rawProductId).trim()
      );

      if (matchedProduct) {
        setProduct(matchedProduct);
        // Get other products for "More Product Options"
        setRelatedProducts(
          products.filter((p) => String(p.productID).trim() !== String(matchedProduct.productID).trim()).slice(0, 4)
        );
      } else {
        setProduct(null);
      }
    }
  }, [rawProductId, products]);

  if (productsLoading && !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50/30">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-800"></div>
      </div>
    );
  }

  if (!product && !productsLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-amber-50/30 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">পণ্যটি খুঁজে পাওয়া যায়নি!</h2>
        <Link href="/" className="px-4 py-2 bg-amber-800 text-white rounded-lg font-medium">
          হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  if (!product) return null;

  // Combine media
  const images = Array.isArray(product.productImageUrls) ? product.productImageUrls.filter(Boolean) : [];
  const videos = Array.isArray(product.productYtVideoUrls) ? product.productYtVideoUrls.filter(Boolean) : [];

  const mediaItems = [
    ...images.map((url) => ({ type: "image" as const, url })),
    ...videos.map((url) => ({ type: "video" as const, url })),
  ];

  const currentMedia = mediaItems[selectedMediaIndex] || { type: "image", url: "/placeholder.jpg" };

  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}?autoplay=1` : null;
  };

  const handleBuyNow = () => {
    addToCart(product);
    setIsCartOpen(true);
  };

  const faqs = [
    {
      q: "পণ্যটি ডেলিভারি পেতে কত দিন সময় লাগবে?",
      a: "ঢাকার ভেতরে সাধারণত ২-৩ কর্মদিবস এবং ঢাকার বাইরে ৩-৫ কর্মদিবসের মধ্যে ডেলিভারি সম্পন্ন করা হয়।",
    },
    {
      q: "কাস্টমাইজড পণ্যের ক্ষেত্রে কীভাবে অর্ডার করব?",
      a: "কাস্টমাইজড পণ্যের জন্য অর্ডার করার পর আমাদের টিম সরাসরি আপনার সাথে যোগাযোগ করে বিস্তারিত পছন্দ জেনে নেবে।",
    },
    {
      q: "পণ্য পাওয়ার পর কীভাবে মূল্য পরিশোধ করব?",
      a: "আমাদের ক্যাশ অন ডেলিভারি (Cash on Delivery) এবং বিকাশ/নগদ পেমেন্ট সুবিধা রয়েছে।",
    },
  ];

  return (
    <div className="min-h-screen bg-amber-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-slate-600 hover:text-amber-800 transition text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>পূর্ববর্তী পেজে যান</span>
        </button>

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 md:p-8 rounded-2xl border border-amber-100 shadow-sm">

          {/* Feature 1: Interactive Product Media View */}
          <div className="space-y-4">
            <div className="relative h-80 md:h-[420px] w-full bg-slate-900 rounded-xl overflow-hidden">
              {currentMedia.type === "image" ? (
                <Image
                  src={currentMedia.url}
                  alt={product.productName}
                  fill
                  className="object-cover"
                  priority
                />
              ) : isPlayingVideo ? (
                <iframe
                  src={getYouTubeEmbedUrl(currentMedia.url) || ""}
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
                  <Image
                    src={`https://img.youtube.com/vi/${currentMedia.url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/)?.[2]}/hqdefault.jpg`}
                    alt="Video thumbnail"
                    fill
                    className="object-cover opacity-80"
                  />
                  <div className="z-10 p-4 bg-red-600 rounded-full text-white shadow-xl hover:scale-110 transition">
                    <Play className="w-8 h-8 fill-white" />
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery Bar */}
            {mediaItems.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {mediaItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedMediaIndex(idx);
                      setIsPlayingVideo(false);
                    }}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition ${selectedMediaIndex === idx ? "border-amber-700 ring-2 ring-amber-700/20" : "border-slate-200"
                      }`}
                  >
                    {item.type === "image" ? (
                      <Image src={item.url} alt="thumbnail" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full bg-slate-800 flex items-center justify-center text-white">
                        <Play className="w-5 h-5 fill-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Feature 2 & 3: Product Name, Bio, Cart & Buy Option */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold uppercase bg-amber-100 text-amber-800 px-2.5 py-1 rounded-md">
                  {product.productType}
                </span>
                {product.IsCustomized && (
                  <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md">
                    কাস্টমাইজড সুবিধা প্রযোজ্য
                  </span>
                )}
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{product.productName}</h1>

              {product.productOwner && (
                <p className="text-sm text-slate-500">
                  হাতে গড়েছেন: <span className="font-semibold text-slate-700">{product.productOwner}</span>
                </p>
              )}

              <p className="text-3xl font-bold text-amber-900">৳{product.productPrice}</p>

              <hr className="border-slate-100" />

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-700">পণ্যের বিবরণ:</h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {product.productBio || "এই পণ্যটি সম্পূর্ণ নিজস্ব হাতে তৈরি নিপুণ কারুকাজের একটি নিদর্শন।"}
                </p>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="flex items-center text-xs text-slate-600 space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>১০০% খাঁটি ও গুণগত মান নিশ্চিত</span>
                </div>
                <div className="flex items-center text-xs text-slate-600 space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>সারাদেশে হোম ডেলিভারি সুবিধা</span>
                </div>
              </div>
            </div>

            {/* Cart & Buy Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <button
                onClick={() => {
                  addToCart(product);
                  alert("আপনার প্রোডাক্টটি কার্টে সংযুক্ত করা হয়েছে।");
                }}
                className="py-3.5 px-4 border-2 border-amber-800 text-amber-800 font-bold rounded-xl hover:bg-amber-50 transition flex items-center justify-center space-x-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>কার্টে যোগ করুন</span>
              </button>
              {/* <button
                onClick={handleBuyNow}
                className="py-3.5 px-4 bg-amber-800 text-white font-bold rounded-xl hover:bg-amber-900 transition text-sm shadow-md"
              >
                সরাসরি কিনুন
              </button> */}
            </div>
          </div>
        </div>

        {/* Feature 4: FAQ Section */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-amber-100 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-800 border-b pb-3">সাধারণ জিজ্ঞাসাবলী (FAQ)</h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-100 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-4 text-left font-semibold text-slate-800 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition text-sm md:text-base"
                >
                  <span>{faq.q}</span>
                  {openFaqIndex === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openFaqIndex === idx && (
                  <div className="p-4 text-slate-600 text-sm bg-white border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Feature 5: More Product Options */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">আরও পছন্দনীয় পণ্যসমূহ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.productID} product={relProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}