"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { X, Trash2, Plus, Minus } from "lucide-react";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    hasCustomizedItems,
    clearCart,
  } = useCart();

  const [isCheckout, setIsCheckout] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState<"inside" | "outside">("inside");
  const [paymentType, setPaymentType] = useState<"Cash On Delivery" | "Bank Transfer" | "Bkash" | "Nagad">("Cash On Delivery");

  const courierCharge = deliveryZone === "inside" ? 90 : 130;
  const total = subtotal + courierCharge;

  const handleSubmitOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const payload = {
      action: "createOrder",
      customerName: formData.get("customerName"),
      customerContactNumber: formData.get("customerContactNumber"),
      district: formData.get("district"),
      thana: formData.get("thana"),
      area: formData.get("area"),
      productsQuatity: cart,
      subtotal,
      courierCharge,
      total,
      isCustomized: hasCustomizedItems,
      paymentType,
      accountNo: formData.get("accountNo") || "",
      transactionId: formData.get("transactionId") || "",
    };

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const waMessage = encodeURIComponent(
        `নতুন অর্ডার!\nনাম: ${payload.customerName}\nফোন: ${payload.customerContactNumber}\nমোট মূল্য: ৳${total}`
      );
      window.open(`https://wa.me/8801716852654?text=${waMessage}`, "_blank");
      alert("আপনার অর্ডার সফলভাবে জমা হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।");
      clearCart();
      setIsCheckout(false);
      setIsCartOpen(false);
    } else {
      alert("অর্ডার সম্পূর্ণ করা যায়নি। আবার চেষ্টা করুন।");
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-xl flex flex-col justify-between overflow-y-auto p-6">
        <div>
          <div className="flex justify-between items-center border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800">
              {isCheckout ? "অর্ডার চেকাউট" : "আপনার কার্ট"}
            </h2>
            <button onClick={() => setIsCartOpen(false)} className="text-slate-500 hover:text-black">
              <X className="w-6 h-6" />
            </button>
          </div>

          {!isCheckout ? (
            <div className="divide-y my-4">
              {cart.length === 0 ? (
                <p className="text-center text-slate-500 py-8">কার্ট খালি রয়েছে</p>
              ) : (
                cart.map((item) => (
                  <div key={item.productID} className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-800">{item.productName}</h4>
                      <p className="text-sm text-slate-500">৳{item.unitPrice} × {item.quantity}</p>
                      <p className="font-bold text-amber-800">৳{item.subtotal}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.productID, item.quantity - 1)}
                        className="p-1 bg-slate-100 rounded"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productID, item.quantity + 1)}
                        className="p-1 bg-slate-100 rounded"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.productID)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <form id="orderForm" onSubmit={handleSubmitOrder} className="space-y-4 my-4">
              <div>
                <label className="text-xs font-semibold">আপনার নাম *</label>
                <input required name="customerName" className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold">মোবাইল নম্বর *</label>
                <input required name="customerContactNumber" className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold">জেলা *</label>
                <input required name="district" className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold">থানা / উপজেলা *</label>
                <input required name="thana" className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold">এলাকা / জোন *</label>
                <input required name="area" className="w-full border rounded p-2 text-sm" />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">ডেলিভারি এলাকা *</label>
                <div className="flex space-x-4">
                  <label className="flex items-center text-sm">
                    <input
                      type="radio"
                      name="deliveryZone"
                      checked={deliveryZone === "inside"}
                      onChange={() => setDeliveryZone("inside")}
                    />
                    <span className="ml-1">ঢাকার ভেতরে (৳৯০)</span>
                  </label>
                  <label className="flex items-center text-sm">
                    <input
                      type="radio"
                      name="deliveryZone"
                      checked={deliveryZone === "outside"}
                      onChange={() => setDeliveryZone("outside")}
                    />
                    <span className="ml-1">ঢাকার বাইরে (৳১৩০)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">পেমেন্ট মেথড *</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(["Cash On Delivery", "Bank Transfer", "Bkash", "Nagad"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentType(method)}
                      className={`p-2 border rounded text-center ${
                        paymentType === method ? "border-amber-600 bg-amber-50 font-bold" : ""
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {paymentType === "Cash On Delivery" && hasCustomizedItems && (
                <div className="p-2 bg-amber-100 text-amber-900 text-xs rounded">
                  হাতে তৈরি বা কাস্টমাইজড পণ্যের জন্য অর্ধেকমূল্য পূর্বে পরিশোধ করতে হবে।
                </div>
              )}

              {paymentType !== "Cash On Delivery" && (
                <div className="p-3 bg-slate-50 text-xs rounded border space-y-1">
                  <p className="font-bold">পেমেন্ট ডিটেইলস:</p>
                  {paymentType === "Bank Transfer" ? (
                    <p>BRAC Bank | A/C: 1057436470001 | SOUMEN BISWAS | Khulna Branch</p>
                  ) : (
                    <p>{paymentType === "Bkash" ? "Personal: +8801998411464" : "Personal: +8801716852654"}</p>
                  )}
                </div>
              )}

              {paymentType === "Bank Transfer" && (
                <input
                  name="accountNo"
                  placeholder="একাউন্ট নম্বর (A/C No)"
                  className="w-full border rounded p-2 text-sm"
                />
              )}

              {(paymentType === "Bkash" || paymentType === "Nagad") && (
                <input
                  name="transactionId"
                  placeholder="Sender Number / Transaction ID"
                  className="w-full border rounded p-2 text-sm"
                />
              )}
            </form>
          )}
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>সাবটোটাল:</span>
            <span>৳{subtotal}</span>
          </div>
          {isCheckout && (
            <div className="flex justify-between text-sm mb-1">
              <span>কুরিয়ার চার্জ:</span>
              <span>৳{courierCharge}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold border-t pt-2 mb-4">
            <span>সর্বমোট:</span>
            <span className="text-amber-900">৳{isCheckout ? total : subtotal}</span>
          </div>

          {!isCheckout ? (
            <button
              disabled={cart.length === 0}
              onClick={() => setIsCheckout(true)}
              className="w-full py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 disabled:bg-slate-300"
            >
              চেকাউট করুন
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setIsCheckout(false)}
                className="w-1/3 py-3 border border-slate-300 rounded-lg"
              >
                পিছনে যান
              </button>
              <button
                type="submit"
                form="orderForm"
                className="w-2/3 py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700"
              >
                অর্ডার নিশ্চিত করুন
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}