import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

function SignupForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(username, email, password);
      navigate('/');
    } catch (error) {
      // Error toast is handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg max-w-sm mx-auto w-full">
      <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">Sign Up</h2>
      <div className="mb-4">
        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="username">
          Username
        </label>
        <div className="flex items-center border rounded-md shadow-sm bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <User size={20} className="text-gray-400 mx-3" />
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 bg-transparent focus:outline-none"
            placeholder="Username"
            required
          />
        </div>
      </div>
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
        {loading ? 'Signing Up...' : 'Sign Up'}
      </button>
      <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Already have an account?
        <button
          type="button"
          className="ml-2 text-green-600 dark:text-green-400 hover:underline font-semibold"
          onClick={() => navigate('/login')}
        >
          Log In
        </button>
      </div>
    </form>
  );
}

export default SignupForm;