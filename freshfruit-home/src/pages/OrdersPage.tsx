// src/pages/OrdersPage.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

/** ===== 精确声明后端返回的类型 ===== */
type ApiOrderItem = {
  id: string;
  productId: string | null;
  name: string;
  price: number;
  qty: number;
  image: string | null;
};

type ApiOrder = {
  id: string;
  createdAt: string; // ISO
  subtotal: number;
  couponCode?: string | null;
  couponType?: 'percent' | 'amount' | null;
  couponValue?: number | null;
  discount: number;
  total: number;
  note?: string | null;
  items: ApiOrderItem[];
};

/** ===== 页面内用于展示的轻量视图类型（避免与 CartItem 强绑定） ===== */
type OrderItemView = {
  name: string;
  qty: number;
};

type OrderView = {
  id: string;
  date: string;
  items: OrderItemView[];
  subtotal: number;
  couponCode?: string;
  couponType?: 'percent' | 'amount';
  couponValue?: number;
  discount: number;
  total: number;
  note?: string;
};

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderView[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/orders`);
        if (!res.ok) throw new Error(`Failed to fetch orders: ${res.status}`);
        const data: ApiOrder[] = await res.json();

        // 映射到更轻量的前端视图数据
        const mapped: OrderView[] = data.map((o) => ({
          id: o.id,
          date: o.createdAt,
          items: o.items.map((i) => ({ name: i.name, qty: i.qty })),
          subtotal: o.subtotal,
          couponCode: o.couponCode ?? undefined,
          couponType: o.couponType ?? undefined,
          couponValue: o.couponValue ?? undefined,
          discount: o.discount,
          total: o.total,
          note: o.note ?? undefined,
        }));

        setOrders(mapped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <p className="p-6">Loading orders…</p>;
  if (orders.length === 0) return <p className="p-6">No orders yet.</p>;

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">My Orders</h1>

      <div className="space-y-6">
        {orders
          .slice()
          .reverse()
          .map((o) => (
            <div
              key={o.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Order #{o.id}</h2>
                <span className="text-sm text-gray-500">
                  {new Date(o.date).toLocaleString()}
                </span>
              </div>

              <ul className="mt-3 space-y-1">
                {o.items.map((it, idx) => (
                  <li key={`${o.id}-${idx}`}>
                    {it.name} × {it.qty}
                  </li>
                ))}
              </ul>

              <div className="mt-3 font-bold">Total: ${o.total.toFixed(2)}</div>
            </div>
          ))}
      </div>

      <Link
        to="/products"
        className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
