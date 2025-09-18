/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem } from './CartContext';


export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;                 // 使用时的原始小计
  couponCode?: string;              // 使用的优惠码
  couponType?: 'percent' | 'amount';
  couponValue?: number;
  discount: number;                 // 抵扣金额
  total: number;                    // 抵扣后的应付
  note?: string;
}

interface OrderState {
  orders: Order[];
  addOrder: (o: Order) => void;
}

const OrderContext = createContext<OrderState | undefined>(undefined);

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used inside OrderProvider');
  return ctx;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (o: Order) => setOrders((prev) => [...prev, o]);

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
