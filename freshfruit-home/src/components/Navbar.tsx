// src/components/Navbar.tsx
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';           // icon library
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  /* cart badge */
  const { items } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  /* auth state */
  const { user, logout } = useAuth();

  /* theme toggle */
  const { theme, toggle } = useTheme();

  return (
    <nav className="bg-green-600 text-white px-6 py-3 flex justify-between items-center">
      {/* logo */}
      <Link to="/" className="text-xl font-bold">
        FreshFruit
      </Link>

      {/* links + buttons */}
      <div className="space-x-6 flex items-center relative">
        <Link to="/" className="hover:text-yellow-200">
          Home
        </Link>

        <Link to="/products" className="hover:text-yellow-200">
          Products
        </Link>

        {/* cart with badge */}
        <Link to="/cart" className="hover:text-yellow-200 relative">
          Cart
          {totalQty > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-600 text-xs px-1.5 rounded-full">
              {totalQty}
            </span>
          )}
        </Link>
        <Link to="/wheel" className="hover:text-yellow-200">Wheel</Link>
        {/* theme toggle */}
        <button
          onClick={toggle}
          title="Toggle theme"
          className="p-1.5 rounded hover:bg-white/20"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* auth section */}
        {user ? (
          <>
            <span className="ml-2">Hi, {user.username}</span>
            <button
              onClick={logout}
              className="ml-2 bg-white/20 px-2 py-1 rounded hover:bg-white/30"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth?mode=login" className="hover:text-yellow-200">
            Login
          </Link>
        )}
        <Link to="/orders" className="hover:text-yellow-200">
  Orders
</Link>
      </div>
    </nav>
  );
}

export default Navbar;
