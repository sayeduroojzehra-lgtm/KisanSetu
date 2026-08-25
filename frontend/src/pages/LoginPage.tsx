import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Wheat } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
      setSubmitting(false);
    }
  }

  return (
    <div className="container-page flex justify-center py-14">
      <div className="w-full max-w-md">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-sm">
            <Wheat size={24} />
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-stone-900">Welcome back</h1>
          <p className="mt-2 text-sm text-stone-600">
            Sign in to manage listings, track prices and get advisories.
          </p>
        </div>

        <Card className="mt-8 p-6 sm:p-8">
          <Card className="mb-6 border-harvest-200 bg-harvest-50 p-3 shadow-none">
            <p className="text-xs font-semibold uppercase tracking-wide text-harvest-800">
              Demo account
            </p>
            <p className="mt-1 text-sm text-harvest-900">
              demo@kisansetu.in · password: <code className="font-mono font-bold">kisan1234</code>
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail('demo@kisansetu.in');
                setPassword('kisan1234');
              }}
              className="mt-1.5 text-xs font-medium text-harvest-800 underline underline-offset-2 hover:text-harvest-950"
            >
              Fill demo credentials
            </button>
          </Card>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email address"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>
            )}
            <Button type="submit" size="lg" loading={submitting} className="w-full">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-600">
            New to KisanSetu?{' '}
            <Link
              to="/register"
              className="font-semibold text-brand-700 underline-offset-2 hover:underline"
            >
              Create a free account
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
