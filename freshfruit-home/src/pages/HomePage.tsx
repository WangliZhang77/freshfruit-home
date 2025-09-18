// src/pages/HomePage.tsx
import { Link } from 'react-router-dom';
import BannerCarousel from '../components/BannerCarousel';
import { products } from '../data/products';

// 小圆卡复用样式
function RoundLink({ to, img, name }: { to: string; img: string; name: string }) {
  return (
    <Link
      to={to}
      className="group flex flex-col items-center gap-2 rounded-2xl bg-white/70 dark:bg-surface-dark p-5 shadow hover:shadow-lg transition"
    >
      <img
        src={img}
        alt={name}
        className="h-20 w-20 rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary-500 transition"
      />
      <span className="text-sm font-medium text-slate-800 dark:text-slate-100 group-hover:text-primary-600">
        {name}
      </span>
    </Link>
  );
}

function HomePage() {
  // 选取你想放在首页的“精选”水果（按类别或名字找出对应 id）
  const pick = (category: string) =>
    products.find((p) => p.category === category);

  const featured = [
    pick('Apples'),
    pick('Bananas'),
    pick('Cantaloupes'),
    pick('Grapes'),
    pick('Kiwifruit'),
    pick('Lemons'),
    pick('Pears'),
    pick('Passionfruit'),
    pick('Pineapples'),
    pick('Mangoes'),
    pick('Strawberries'),
    pick('Watermelons'),
  ].filter(Boolean) as typeof products;

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Banner */}
      <BannerCarousel />

      {/* 精选水果：点击直达详情页 */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Shop by Category</h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
          {featured.map((p) => (
            <RoundLink key={p.id} to={`/product/${p.id}`} img={p.image} name={p.category} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
