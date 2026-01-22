import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (error) {
      // toast.error is handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg max-w-sm mx-auto w-full">
      <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">Log In</h2>
      <div className="mb-4">
        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">
          Email
        </label>
        <div className="flex items-center border rounded-md shadow-sm bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <Mail size={20} className="text-gray-400 mx-3" />
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-transparent focus:outline-none"
            placeholder="your@email.com"
            required
          />
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="password">
          Password
        </label>
        <div className="flex items-center border rounded-md shadow-sm bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <Lock size={20} className="text-gray-400 mx-3" />
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-transparent focus:outline-none"
            placeholder="••••••••"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors disabled:bg-gray-400"
        disabled={loading}
      >
        {loading ? 'Logging In...' : 'Log In'}
      </button>
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Don't have an account? <Link to="/signup" className="text-green-600 dark:text-green-400 hover:underline">Sign Up</Link>
      </p>
    </form>
  );
}

export default LoginForm;