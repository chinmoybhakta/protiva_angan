"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product, PRODUCT_TYPES, Order, CartItem } from "@/types";
import { Plus, Trash2, Edit, X } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states for multi-URLs
  const [imageUrls, setImageUrls] = useState<string[]>([""]);
  const [ytVideoUrls, setYtVideoUrls] = useState<string[]>([""]);

  const router = useRouter();

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const handleUnauthorized = () => {
    alert("আপনার সেশনটি শেষ হয়ে গেছে। পুনরায় লগইন করুন।");
    router.push("/admin");
  };

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
  };

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
  };

  // Helper handlers for dynamic URL inputs
  const handleUrlChange = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
    val: string
  ) => {
    const updated = [...list];
    updated[index] = val;
    setList(updated);
  };

  const addUrlField = (setList: React.Dispatch<React.SetStateAction<string[]>>) => {
    setList((prev) => [...prev, ""]);
  };

  const removeUrlField = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number
  ) => {
    if (list.length === 1) return;
    setList(list.filter((_, i) => i !== index));
  };

  const handleCreateOrUpdateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const isEdit = Boolean(editingProduct);
    const action = isEdit ? "updateProduct" : "createProduct";

    const payload = {
      action,
      productID: isEdit ? editingProduct!.productID : Date.now(),
      productName: formData.get("productName"),
      IsCustomized: formData.get("IsCustomized") === "on",
      productType: formData.get("productType"),
      productBio: formData.get("productBio"),
      productOwner: formData.get("productOwner"),
      productPrice: Number(formData.get("productPrice")),
      productImageUrls: imageUrls.filter(Boolean),
      productYtVideoUrls: ytVideoUrls.filter(Boolean),
    };

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.status === 401) {
      handleUnauthorized();
      return;
    }

    form.reset();
    setEditingProduct(null);
    setImageUrls([""]);
    setYtVideoUrls([""]);
    fetchProducts();
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setImageUrls(p.productImageUrls?.length ? p.productImageUrls : [""]);
    setYtVideoUrls(p.productYtVideoUrls?.length ? p.productYtVideoUrls : [""]);
  };

  const handleDeleteProduct = async (productID: number) => {
    if (!confirm("পণ্যটি মুছে ফেলতে চান?")) return;
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteProduct", productID }),
    });

    if (res.status === 401) {
      handleUnauthorized();
      return;
    }

    fetchProducts();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab("products")}
              className={`px-4 py-2 font-bold rounded ${
                activeTab === "products" ? "bg-amber-800 text-white" : "bg-white border"
              }`}
            >
              পণ্য ম্যানেজমেন্ট
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 font-bold rounded ${
                activeTab === "orders" ? "bg-amber-800 text-white" : "bg-white border"
              }`}
            >
              অর্ডার সমূহ
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 text-sm"
          >
            লগআউট
          </button>
        </div>

        {activeTab === "products" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Create / Edit Form */}
            <form onSubmit={handleCreateOrUpdateProduct} className="bg-white p-4 rounded border space-y-3">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-bold">{editingProduct ? "পণ্য এডিট করুন" : "নতুন পণ্য যুক্ত করুন"}</h3>
                {editingProduct && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setImageUrls([""]);
                      setYtVideoUrls([""]);
                    }}
                    className="text-xs text-red-600 font-bold"
                  >
                    ক্যানসেল
                  </button>
                )}
              </div>

              <input
                name="productName"
                placeholder="পণ্যের নাম"
                defaultValue={editingProduct?.productName || ""}
                required
                className="w-full border p-2 text-sm rounded"
              />
              <select
                name="productType"
                defaultValue={editingProduct?.productType || PRODUCT_TYPES[0]}
                required
                className="w-full border p-2 text-sm rounded"
              >
                {PRODUCT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <input
                name="productPrice"
                type="number"
                placeholder="মূল্য"
                defaultValue={editingProduct?.productPrice || ""}
                required
                className="w-full border p-2 text-sm rounded"
              />
              <textarea
                name="productBio"
                placeholder="বিবরণ"
                defaultValue={editingProduct?.productBio || ""}
                className="w-full border p-2 text-sm rounded"
              />
              <input
                name="productOwner"
                placeholder="কারিগর"
                defaultValue={editingProduct?.productOwner || ""}
                className="w-full border p-2 text-sm rounded"
              />

              {/* Dynamic Image URLs */}
              <div className="space-y-1">
                <label className="text-xs font-bold block">ইমেজ URLs:</label>
                {imageUrls.map((url, idx) => (
                  <div key={idx} className="flex gap-1">
                    <input
                      type="url"
                      placeholder="https://..."
                      value={url}
                      onChange={(e) => handleUrlChange(imageUrls, setImageUrls, idx, e.target.value)}
                      className="w-full border p-1.5 text-xs rounded"
                    />
                    <button
                      type="button"
                      onClick={() => removeUrlField(imageUrls, setImageUrls, idx)}
                      className="p-1.5 text-red-600 border rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addUrlField(setImageUrls)}
                  className="text-xs text-amber-800 font-bold flex items-center gap-1 mt-1"
                >
                  <Plus className="w-3 h-3" /> আরও ইমেজ যুক্ত করুন
                </button>
              </div>

              {/* Dynamic YouTube Video URLs */}
              <div className="space-y-1">
                <label className="text-xs font-bold block">ইউটিউব ভিডিও URLs:</label>
                {ytVideoUrls.map((url, idx) => (
                  <div key={idx} className="flex gap-1">
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={url}
                      onChange={(e) => handleUrlChange(ytVideoUrls, setYtVideoUrls, idx, e.target.value)}
                      className="w-full border p-1.5 text-xs rounded"
                    />
                    <button
                      type="button"
                      onClick={() => removeUrlField(ytVideoUrls, setYtVideoUrls, idx)}
                      className="p-1.5 text-red-600 border rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addUrlField(setYtVideoUrls)}
                  className="text-xs text-amber-800 font-bold flex items-center gap-1 mt-1"
                >
                  <Plus className="w-3 h-3" /> আরও ভিডিও যুক্ত করুন
                </button>
              </div>

              <label className="flex items-center text-sm pt-2">
                <input
                  type="checkbox"
                  name="IsCustomized"
                  defaultChecked={editingProduct?.IsCustomized || false}
                  className="mr-2"
                />{" "}
                কাস্টমাইজড পণ্য
              </label>

              <button type="submit" className="w-full py-2 bg-amber-700 text-white rounded font-bold text-sm">
                {editingProduct ? "হালনাগাদ করুন" : "সংরক্ষণ করুন"}
              </button>
            </form>

            {/* Product List View */}
            <div className="md:col-span-2 space-y-2">
              <h3 className="font-bold">বর্তমান পণ্য তালিকা ({products.length})</h3>
              {products.map((p) => (
                <div key={p.productID} className="bg-white p-3 rounded border flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800">{p.productName}</p>
                    <p className="text-xs text-slate-500">
                      {p.productType} — ৳{p.productPrice}
                    </p>
                    <p className="text-[10px] text-amber-800">
                      ইমেজ: {p.productImageUrls?.length || 0}টি | ভিডিও: {p.productYtVideoUrls?.length || 0}টি
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.productID)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Order List View with Item Details */
          <div className="bg-white border rounded p-4 overflow-x-auto space-y-4">
            <h3 className="font-bold">অর্ডার তালিকা ({orders.length})</h3>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b bg-slate-100">
                  <th className="p-2">গ্রাহক ও যোগাযোগ</th>
                  <th className="p-2">ঠিকানা</th>
                  <th className="p-2">অর্ডারকৃত পণ্যসামগ্রী (প্রোডাক্ট ও পরিমাণ)</th>
                  <th className="p-2">কুরিয়ার & মোট</th>
                  <th className="p-2">পেমেন্ট মেথড</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, idx) => {
                  let items: CartItem[] = [];
                  try {
                    items = typeof o.productsQuatity === "string" 
                      ? JSON.parse(o.productsQuatity) 
                      : o.productsQuatity || [];
                  } catch (e) {
                    items = [];
                  }

                  return (
                    <tr key={idx} className="border-b hover:bg-slate-50">
                      <td className="p-2 font-medium">
                        <p className="font-bold text-slate-900">{o.customerName}</p>
                        <p className="text-slate-500">{o.customerContactNumber}</p>
                      </td>
                      <td className="p-2 text-slate-600 max-w-[150px]">{o.customerAddress}</td>
                      <td className="p-2">
                        <div className="space-y-1">
                          {items.map((item, i) => (
                            <div key={i} className="flex justify-between border-b border-dashed pb-0.5">
                              <span>
                                {item.productName} <b className="text-amber-800">x{item.quantity}</b>
                              </span>
                              <span className="text-slate-500">৳{item.subtotal}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-2">
                        <p>সাবটোটাল: ৳{o.subtotal}</p>
                        <p className="text-slate-500">কুরিয়ার: ৳{o.courierCharge}</p>
                        <p className="font-bold text-amber-900">সর্বমোট: ৳{o.total}</p>
                      </td>
                      <td className="p-2">
                        <span className="font-bold px-1.5 py-0.5 bg-slate-100 rounded border">
                          {o.paymentType}
                        </span>
                        {o.accountNo && <p className="mt-1 text-[10px]">A/C: {o.accountNo}</p>}
                        {o.transactionId && <p className="mt-1 text-[10px]">TrxID: {o.transactionId}</p>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}