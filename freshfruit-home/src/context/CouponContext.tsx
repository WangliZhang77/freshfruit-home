/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type Coupon = {
  id: string;
  code: string;                       // e.g. FF-AB12CD
  discountType: 'percent' | 'amount'; // percent=折扣百分比, amount=直减金额
  value: number;                      // 5 -> 5% 或 5 NZD
  createdAt: string;
  expiresAt: string;                  // ISO
  used: boolean;
};

type CouponState = {
  coupons: Coupon[];
  addCoupon: (c: Coupon) => void;
  markUsed: (code: string) => void;
  availableCoupons: () => Coupon[]; // 未过期且未使用
};

const CouponContext = createContext<CouponState | undefined>(undefined);

export function useCoupons() {
  const ctx = useContext(CouponContext);
  if (!ctx) throw new Error('useCoupons must be used inside CouponProvider');
  return ctx;
}

export function CouponProvider({ children }: { children: ReactNode }) {
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('coupons');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('coupons', JSON.stringify(coupons));
  }, [coupons]);

  const addCoupon = (c: Coupon) => setCoupons((prev) => [c, ...prev]);

  const markUsed = (code: string) =>
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, used: true } : c)));

  const availableCoupons = () => {
    const now = Date.now();
    return coupons.filter((c) => !c.used && new Date(c.expiresAt).getTime() > now);
  };

  return (
    <CouponContext.Provider value={{ coupons, addCoupon, markUsed, availableCoupons }}>
      {children}
    </CouponContext.Provider>
  );
}
