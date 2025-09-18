import { useLocation, Link } from 'react-router-dom';

function OrderSuccessPage() {
  const { state } = useLocation() as { state: { name: string } | null };
  const username = state?.name ?? 'Customer';

  return (
    <div className="p-6 text-center space-y-4">
      <h2 className="text-3xl font-semibold">Thank you, {username}!</h2>
      <p>Your order has been placed successfully.</p>
      <Link
        to="/products"
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded inline-block"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccessPage;
