// src/pages/ProductDetailPage.tsx
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => String(p.id) === id);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-slate-600 dark:text-slate-300">
          Product not found.
        </p>
        <Link to="/products" className="text-primary-600 hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/products" className="text-primary-600 hover:underline">
        ← Back to Products
      </Link>

      <div className="mt-6 grid md:grid-cols-2 gap-8 bg-white dark:bg-surface-dark rounded-xl shadow-lg p-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 md:h-96 object-cover rounded-lg"
        />

        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
            {product.name}
          </h1>

          <div className="text-2xl font-bold text-primary-600">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.description || 'Fresh and tasty fruit.'}
          </p>

          <button
            onClick={() => addItem(product)}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 transition shadow-md"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
