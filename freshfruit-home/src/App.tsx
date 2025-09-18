// src/App.tsx
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AuthPage from './pages/AuthPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrdersPage from './pages/OrdersPage';
import WheelPage from './pages/WheelPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* main 占满剩余空间，Footer 自然贴底 */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />

          <Route path="/category/:name" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />

          <Route path="/auth" element={<AuthPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/orders" element={<OrdersPage />} />

          <Route path="/wheel" element={<WheelPage />} />

          {/* 可选：兜底路由，未匹配时回到首页或自定义 404 */}
          {/* <Route path="*" element={<HomePage />} /> */}
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
