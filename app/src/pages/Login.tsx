import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [socialLoading, setSocialLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
    setLoading(false);
  };

  // Social login handler
  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setSocialLoading(true);
    setError(null);
    try {
      const { error } = await import('../utils/supabaseClient').then(({ supabase }) =>
        supabase.auth.signInWithOAuth({ provider })
      );
      if (error) setError(error.message);
    } catch (err: any) {
      setError(err.message || 'Social login failed');
    }
    setSocialLoading(false);
  };

  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="bg-secondary text-text px-3 py-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="bg-secondary text-text px-3 py-2 rounded"
          required
        />
        <button type="submit" className="bg-accent text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="flex flex-col gap-2 mt-4">
        <button
          type="button"
          className="bg-white text-black border border-gray-300 px-4 py-2 rounded flex items-center justify-center gap-2"
          onClick={() => handleSocialLogin('google')}
          disabled={socialLoading}
        >
          <span>🔗</span> {socialLoading ? 'Redirecting...' : 'Login with Google'}
        </button>
        <button
          type="button"
          className="bg-black text-white px-4 py-2 rounded flex items-center justify-center gap-2"
          onClick={() => handleSocialLogin('github')}
          disabled={socialLoading}
        >
          <span>🐙</span> {socialLoading ? 'Redirecting...' : 'Login with GitHub'}
        </button>
      </div>
      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
      <div className="mt-4 text-sm">
        <a href="/register" className="text-accent underline">Register</a> |{' '}
        <a href="/reset-password" className="text-accent underline">Forgot Password?</a>
      </div>
    </div>
  );
};

export default Login;
