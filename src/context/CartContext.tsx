"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem, Product } from "@/types";

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productID: number) => void;
  updateQuantity: (productID: number, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  subtotal: number;
  hasCustomizedItems: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pratibha_cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("pratibha_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productID === product.productID);
      if (existing) {
        return prev.map((item) =>
          item.productID === product.productID
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * item.unitPrice,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          productID: product.productID,
          productName: product.productName,
          quantity: 1,
          unitPrice: product.productPrice,
          subtotal: product.productPrice,
          IsCustomized: product.IsCustomized,
          imageUrl: product.productImageUrls?.[0] || "",
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productID: number) => {
    setCart((prev) => prev.filter((item) => item.productID !== productID));
  };

  const updateQuantity = (productID: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productID);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productID === productID
          ? { ...item, quantity, subtotal: quantity * item.unitPrice }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((acc, item) => acc + item.subtotal, 0);
  const hasCustomizedItems = cart.some((item) => item.IsCustomized);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        hasCustomizedItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};