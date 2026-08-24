# 🛒 Bangladeshi Artisan E-Commerce Storefront

A modern, responsive, and performance-driven E-Commerce application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. 

Designed specifically for local artisan platforms and customized product marketplaces, this platform supports multi-media product showcases (images & YouTube video embeds), shopping cart management, toast notifications, and Bengali interface localization.

---

## ✨ Features

- **📱 Dynamic Media Carousel**:
  - Seamlessly combines product photos and YouTube video links into a single carousel.
  - Automatic YouTube Video ID parsing (`watch?v=`, `youtu.be/`, `embed/`, query params).
  - High-resolution YouTube thumbnail auto-generation without external backend dependencies.
  - Smooth embedded video playback with auto-play triggers.

- **🛍️ Complete Cart Management**:
  - Integrated `CartContext` for centralized cart state.
  - "Add to Cart" with custom animated notification toasts.
  - Quick "Buy Now" flow that immediately opens the cart drawer.

- **🎨 Tailored UI / UX**:
  - Bengali (বাংলা) font support and localized UX copy.
  - Customized badges (`কাস্টমাইজড`) and artisan owner details (`কারিগর`).
  - Warm amber-toned aesthetic customized with Tailwind CSS.

- **⚡ Optimized Performance**:
  - Fully dynamic Next.js Client Components (`"use client"`).
  - Unoptimized flag fallback for external YouTube thumbnail CDN requests (`img.youtube.com`).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14+ (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API (`CartContext`)

---

## 📁 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Global layout wrapped with CartProvider
│   │   ├── page.tsx           # Home product listing grid
│   │   └── products/
│   │       └── [id]/
│   │           └── page.tsx   # Detailed product view with media gallery
│   ├── components/
│   │   ├── ProductCard.tsx    # Compact media card with carousel & instant buy
│   │   ├── CartDrawer.tsx     # Sliding sidebar cart component
│   │   └── Toast.tsx          # Alert notification popups
│   ├── context/
│   │   └── CartContext.tsx    # Shopping cart global state logic
│   └── types/
│       └── index.ts           # Shared TypeScript interface definitions
├── public/
│   └── placeholder.jpg        # Fallback images
├── next.config.js             # Next.js image domain configurations
├── package.json
└── README.md