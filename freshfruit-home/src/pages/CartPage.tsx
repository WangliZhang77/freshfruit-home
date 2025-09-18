// src/pages/CartPage.tsx
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, removeItem, changeQty, total } = useCart();

  if (items.length === 0)
    return <p className="p-6">Your cart is empty.</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Shopping Cart</h2>

      {/* cart items */}
      <div className="space-y-4">
        {items.map((i) => (
          <div
            key={i.id}
            className="flex items-center gap-4 bg-white p-4 rounded shadow"
          >
            <img
              src={i.image}
              alt={i.name}
              className="w-16 h-16 object-cover rounded"
            />

            <div className="flex-1">
              <h4>{i.name}</h4>
              <span className="text-green-600">
                ${i.price.toFixed(2)}
              </span>
            </div>

            <input
              type="number"
              min={1}
              value={i.qty}
              onChange={(e) =>
                changeQty(i.id, +e.target.value)
              }
              className="w-16 border rounded text-center"
            />

            <button
              onClick={() => removeItem(i.id)}
              className="text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* total + checkout button */}
      <div className="text-right space-x-4">
        <span className="text-xl font-semibold">
          Total: ${total.toFixed(2)}
        </span>

        <Link
          to="/checkout"
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default CartPage;
