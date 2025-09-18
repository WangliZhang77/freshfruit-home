import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AuthPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const mode = params.get('mode') === 'register' ? 'register' : 'login';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().length < 2 || password.length < 4) {
      alert('Username ≥ 2 chars, password ≥ 4 chars');
      return;
    }
    // 实际项目应请求后端，这里直接本地保存
    login({ username });
    navigate('/'); // 回到首页
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4 capitalize">
        {mode === 'login' ? 'Login' : 'Register'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full border rounded p-2"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border rounded p-2"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded"
        >
          {mode === 'login' ? 'Login' : 'Create Account'}
        </button>
      </form>

      <p className="mt-4 text-sm text-center">
        {mode === 'login' ? (
          <>
            No account?{' '}
            <Link
              to="/auth?mode=register"
              className="text-green-600 hover:underline"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <Link
              to="/auth?mode=login"
              className="text-green-600 hover:underline"
            >
              Login
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

export default AuthPage;
