import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Wheat } from 'lucide-react';

const QUICK_LINKS = [
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/dashboard', label: 'Farmer Dashboard' },
  { to: '/login', label: 'Sign in' },
  { to: '/register', label: 'Create account' },
];

const RESOURCE_LINKS = [
  { to: '/prices', label: 'Mandi Prices' },
  { to: '/weather', label: 'Weather Advisories' },
  { to: '/schemes', label: 'Government Schemes' },
  { to: '/advisory', label: 'Expert Advisory' },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-800 bg-stone-900 text-stone-400">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white">
              <Wheat size={20} />
            </span>
            <span className="font-display text-lg font-semibold text-white">KisanSetu</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A farmer-first bridge between India's fields and its markets — sell produce directly,
            track live mandi rates and never miss a scheme you qualify for.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="transition-colors hover:text-brand-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200">
            Resources
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {RESOURCE_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="transition-colors hover:text-brand-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={15} className="mt-0.5 shrink-0 text-brand-400" />
              <span>Kisan Helpline · 1800-123-4567 (toll free, 6 AM – 10 PM)</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={15} className="mt-0.5 shrink-0 text-brand-400" />
              <span>support@kisansetu.in</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-brand-400" />
              <span>NASC Complex, Pusa, New Delhi 110012</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© 2026 KisanSetu Technologies Pvt. Ltd. All rights reserved.</p>
          <p>
            Made for Indian farmers · Demo build — data shown is illustrative
            <span className="ml-2 rounded bg-stone-800 px-1.5 py-0.5 font-medium text-stone-300">
              EN | हिंदी
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
