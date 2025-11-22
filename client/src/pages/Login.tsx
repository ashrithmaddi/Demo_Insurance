import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState<'client' | 'agent' | 'admin'>('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Login placeholder: ${role} -> ${email}`);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-slate-50 px-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Secure Access</p>
          <h1 className="text-3xl font-semibold text-slate-900">Sign in to Hello Future</h1>
          <p className="text-sm text-slate-600">
            Preview login experience for clients, agents, and administrators. Backend integration coming soon.
          </p>
        </div>
        <div className="flex rounded-full border border-slate-200 bg-slate-100 p-1 text-sm font-medium text-slate-600">
          {(['client', 'agent', 'admin'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setRole(type)}
              className={[
                'flex-1 rounded-full px-3 py-2 capitalize transition',
                role === type ? 'bg-indigo-600 text-white shadow' : 'hover:text-indigo-600',
              ].join(' ')}
            >
              {type}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-slate-600">
          Need an account?{' '}
          <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Create one here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

