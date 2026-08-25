import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wheat } from 'lucide-react';
import type { UserRole } from '../types';
import { DISTRICT_CLIMATE } from '../data/weather';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

const STATES = Array.from(new Set(DISTRICT_CLIMATE.map((d) => d.state))).sort();

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('farmer');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(phone.trim()))
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!stateName) next.state = 'Select your state.';
    if (password.length < 8) next.password = 'Use at least 8 characters.';
    if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setServerError('');
    try {
      await register({
        name,
        email,
        phone,
        role,
        state: stateName,
        district,
        password,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Registration failed.');
      setSubmitting(false);
    }
  }

  return (
    <div className="container-page flex justify-center py-14">
      <div className="w-full max-w-lg">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-sm">
            <Wheat size={24} />
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-stone-900">
            Join KisanSetu — free forever
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Sell produce at better prices, get weather alerts and claim every scheme you qualify
            for.
          </p>
        </div>

        <Card className="mt-8 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                required
                placeholder="e.g., Ramesh Patil"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
              />
              <Input
                label="Mobile number"
                required
                inputMode="numeric"
                placeholder="10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={errors.phone}
              />
            </div>

            <Input
              label="Email address"
              type="email"
              required
              placeholder="you@example.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <div>
              <span className="mb-1.5 block text-sm font-medium text-stone-700">
                I am a…<span className="text-red-500"> *</span>
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    ['farmer', 'Farmer / Seller', 'I grow and want to sell produce'],
                    ['buyer', 'Buyer / Trader', 'I buy produce in bulk'],
                  ] as const
                ).map(([value, label, hint]) => (
                  <label
                    key={value}
                    className={`cursor-pointer rounded-xl border p-3 transition-colors ${
                      role === value
                        ? 'border-brand-600 bg-brand-50'
                        : 'border-stone-200 hover:border-brand-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={value}
                      checked={role === value}
                      onChange={() => setRole(value)}
                      className="sr-only"
                    />
                    <span className="block text-sm font-semibold text-stone-900">{label}</span>
                    <span className="mt-0.5 block text-xs text-stone-500">{hint}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="State"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                error={errors.state}
              >
                <option value="">Choose a state…</option>
                {STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <Input
                label="District / Village"
                placeholder="e.g., Nashik"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <Input
                label="Confirm password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={errors.confirmPassword}
              />
            </div>

            {serverError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                {serverError}
              </p>
            )}

            <Button type="submit" size="lg" loading={submitting} className="w-full">
              Create my account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-600">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-semibold text-brand-700 underline-offset-2 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
