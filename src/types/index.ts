export const PRODUCT_TYPES = [
  "হস্তশিল্প বস্ত্র ও পোশাক (Textile Handicrafts)",
  "পাটজাত কারুপণ্য (Jute Crafts)",
  "বাঁশ ও বেত শিল্প (Bamboo and Cane Crafts)",
  "মৃৎশিল্প বা মাটির জিনিসপত্র (Pottery and Terracotta)",
  "নকশিকাঁথা (Embroidered Quilts)",
  "শীতলপাটি ও মাদুর (Traditional Grass Mats)",
  "কাঠের খোদাইকৃত শিল্প (Wood Carvings)",
  "ধাতু ও কাঁসা-পিতল শিল্প (Metal and Brassware)",
  "চামড়াজাত হস্তশিল্প (Leather Crafts)",
  "হস্তনির্মিত কাগজ ও কাগজের মণ্ড শিল্প (Handmade Paper and Papier-Mâché)",
  "ঝিনুক ও শামুক শিল্প (Seashell Crafts)"
] as const;

export interface Product {
  productID: number;
  productName: string;
  IsCustomized: boolean;
  productType: typeof PRODUCT_TYPES[number];
  productBio?: string;
  productOwner?: string;
  productPrice: number;
  productImageUrls?: string[];
  productYtVideoUrls?: string[];
}

export interface CartItem {
  productID: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  IsCustomized: boolean;
  imageUrl?: string;
}

export interface Order {
  customerName: string;
  customerContactNumber: string;
  customerAddress: string;
  productsQuatity: CartItem[];
  subtotal: number;
  courierCharge: number;
  total: number;
  isCustomized: boolean;
  paymentType: "COD" | "Bank Transfer" | "Bkash" | "Nagad";
  accountNo?: string;
  transactionId?: string;
}