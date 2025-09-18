// src/pages/CheckoutPage.tsx
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';

import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useCoupons } from '../context/CouponContext';
import type { Order } from '../context/OrderContext';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

function CheckoutPage() {
  const { items, total, removeItem } = useCart();
  const { addOrder } = useOrders();
  const { availableCoupons, markUsed } = useCoupons();
  const navigate = useNavigate();

  // 收货信息
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');

  // 选择的优惠券 code
  const [selectedCode, setSelectedCode] = useState<string>('');

  // ---- 所有 Hook 必须写在顶部 ----
  const subtotal = total;
  const coupons = availableCoupons();

  const selectedCoupon = useMemo(
    () => coupons.find((c) => c.code === selectedCode),
    [coupons, selectedCode]
  );

  const discount = useMemo(() => {
    if (!selectedCoupon) return 0;
    if (selectedCoupon.discountType === 'percent') {
      return +(subtotal * (selectedCoupon.value / 100)).toFixed(2);
    }
    return +Math.min(subtotal, selectedCoupon.value).toFixed(2);
  }, [selectedCoupon, subtotal]);

  const finalTotal = Math.max(0, +(subtotal - discount).toFixed(2));

  if (items.length === 0) {
    return <p className="p-6">Your cart is empty.</p>;
  }

  // ✅ 关键修改：把订单先 POST 到后端，再做本地状态与导航
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2 || address.trim().length < 5) {
      alert('Please fill in valid name and address.');
      return;
    }

    // 发送到后端的 payload（字段名与 server.js 的 POST /orders 对齐）
    const payload = {
      // 如果以后有登录，可传 userId
      userId: undefined as string | undefined,
      items: items.map((i) => ({
        productId: String(i.id),
        name: i.name,
        price: i.price,
        qty: i.qty,
        image: i.image,
      })),
      subtotal,
      couponCode: selectedCoupon?.code,
      couponType: selectedCoupon?.discountType, // 'percent' | 'amount'
      couponValue: selectedCoupon?.value,
      discount,
      total: finalTotal,
      note,
    };

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(`Failed to save order: ${res.status} ${msg}`);
      }

      const saved = await res.json();
      console.log('✅ Saved to DB:', saved);
    } catch (err) {
      console.error(err);
      alert('Failed to save order to database.');
      return; // 失败就不要继续清空购物车和跳转
    }

    // 本地历史（保留本地体验/离线体验）
    const newOrder: Order = {
      id: nanoid(8),
      date: new Date().toISOString(),
      items,
      subtotal,
      couponCode: selectedCoupon?.code,
      couponType: selectedCoupon?.discountType,
      couponValue: selectedCoupon?.value,
      discount,
      total: finalTotal,
      note,
    };

    addOrder(newOrder);
    if (selectedCoupon) markUsed(selectedCoupon.code);
    items.forEach((i) => removeItem(i.id)); // 清空购物车
    navigate('/order-success', { state: { name } });
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Checkout</h1>

      {/* 订单摘要 */}
      <div className="bg-white dark:bg-surface-dark rounded-lg shadow p-4 space-y-2">
        {items.map((i) => (
          <p key={i.id}>
            {i.name} × {i.qty}
          </p>
        ))}
        <div className="border-t pt-3 space-y-1 text-right">
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p className="text-green-700 dark:text-green-400">
            Discount: -${discount.toFixed(2)}
          </p>
          <p className="font-semibold text-lg">Total: ${finalTotal.toFixed(2)}</p>
        </div>
      </div>

      {/* 可用优惠券 */}
      <div className="bg-white dark:bg-surface-dark rounded-lg shadow p-4 space-y-3">
        <label className="block text-sm font-medium mb-1">Coupon</label>
        {coupons.length === 0 ? (
          <p className="text-sm text-gray-500">No coupons available. Try the wheel!</p>
        ) : (
          <select
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="w-full border rounded-lg p-2 bg-white dark:bg-surface-dark"
          >
            <option value="">— Do not use coupon —</option>
            {coupons.map((c) => (
              <option key={c.id} value={c.code}>
                {c.code} • {c.discountType === 'percent' ? `${c.value}% OFF` : `$${c.value} OFF`} •
                Expires {new Date(c.expiresAt).toLocaleDateString()}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 收货信息 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Recipient Name"
          className="w-full border rounded-lg p-2 bg-white dark:bg-surface-dark"
          required
        />
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Shipping Address"
          rows={3}
          className="w-full border rounded-lg p-2 bg-white dark:bg-surface-dark"
          required
        />
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Order Notes (optional)"
          rows={2}
          className="w-full border rounded-lg p-2 bg-white dark:bg-surface-dark"
        />

        <button
          type="submit"
          className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg shadow-md"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
