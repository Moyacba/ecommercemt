export interface Product {
  id?: string;
  barcode?: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  costPrice: number;
  salePrice: number;
  promoPrice: number;
  percentPrice: number;
  stock: number;
  provider: string;
  images: string[];
  specifications?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
