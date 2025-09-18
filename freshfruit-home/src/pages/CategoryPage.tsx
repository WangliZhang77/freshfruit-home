import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

function CategoryPage() {
  const { name } = useParams();          // 读取 URL 参数
  const decoded = decodeURIComponent(name ?? '');

  const filtered = products.filter((p) => p.category === decoded);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">
        {decoded} – {filtered.length} item{filtered.length > 1 && 's'}
      </h2>

      {filtered.length === 0 ? (
        <p>No products found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} item={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
