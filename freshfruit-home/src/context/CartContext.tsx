/* eslint-disable react-refresh/only-export-components */
// src/context/CartContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Product } from '../data/products';

/** 导出给其它模块使用的购物车条目类型：商品 + 数量 */
export interface CartItem extends Product {
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  changeQty: (id: number, qty: number) => void;
  total: number;
}

const CartContext = createContext<CartState | undefined>(undefined);

/** 读取购物车上下文（必须在 <CartProvider> 内使用） */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}

/** 提供购物车状态与操作 */
export function CartProvider({ children }: { children: ReactNode }) {
  // 初始化：从 localStorage 读取
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // 持久化：每次 items 变化时同步到 localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  // 添加商品：已存在则数量 +1，否则新增
  const addItem = (p: Product) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === p.id);
      return found
        ? prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...p, qty: 1 }];
    });
  };

  // 删除单个商品
  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  // 修改数量（若 qty <= 0 则直接移除该商品）
  const changeQty = (id: number, qty: number) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, qty } : i));
    });
  };

  // 计算总价
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, changeQty, total }}>
      {children}
    </CartContext.Provider>
  );
}
