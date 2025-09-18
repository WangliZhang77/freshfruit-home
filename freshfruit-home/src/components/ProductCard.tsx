// src/components/ProductCard.tsx
import { useEffect, useRef, useState } from 'react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

function ProductCard({ item }: { item: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleAdd = () => {
    addItem(item);

    // show micro success feedback
    setAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 1200);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="relative bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-md transition p-4 flex flex-col">
      <img
        src={item.image}
        alt={item.name}
        className="h-40 w-full object-cover rounded-md"
      />

      <h4 className="mt-3 font-medium">{item.name}</h4>
      <span className="text-green-600 font-semibold mt-1">
        ${item.price.toFixed(2)}
      </span>

      <button
        onClick={handleAdd}
        className={`mt-auto relative rounded-md px-4 py-2 font-medium text-white transition
          transform ${added ? 'bg-emerald-600 scale-[0.98]' : 'bg-green-600 hover:bg-green-700'}`}
      >
        {added ? 'Added!' : 'Add to Cart'}
      </button>

      {/* success chip (top-right) */}
      <div
        className={`pointer-events-none absolute right-2 top-2 transition-all duration-300
          ${added ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'}`}
      >
        <div className="flex items-center gap-1 rounded-full bg-emerald-500 text-white text-xs px-2 py-1 shadow">
          {/* check icon */}
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-3.5 h-3.5"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414L8.5 12.086l6.793-6.793a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          Added
        </div>
      </div>

      {/* a11y: screen reader announcement */}
      <div aria-live="polite" className="sr-only">
        {added ? `${item.name} added to cart` : ''}
      </div>
    </div>
  );
}

export default ProductCard;
