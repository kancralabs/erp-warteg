// types/index.ts
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

export interface TransactionItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Transaction {
  id: string;
  date: string;
  time: string;
  customer: string;
  items: TransactionItem[];
  total: number;
  status: string;
}

export interface StockItem {
  id: number;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  lastRestock: string;
  supplier: string;
  avgDaily: number;
  status: 'normal' | 'low' | 'critical';
}