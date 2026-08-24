import "./globals.css";
import { ProductProvider } from "@/context/productContext";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "প্রতিভা অঙ্গন - হাতে গড়া ভালোবাসা",
  description: "হাতে গড়া ভালোবাসায় সাজুক আপনার ঘর। এক অনন্য নিপুণতার নাম — প্রতিভা অঙ্গন।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body className="antialiased bg-amber-50/30 text-slate-800">
        <ProductProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </ProductProvider>
      </body>
    </html>
  );
}