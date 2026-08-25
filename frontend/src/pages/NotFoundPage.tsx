import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
        <Sprout size={32} />
      </span>
      <h1 className="mt-6 font-display text-7xl font-bold text-stone-900">404</h1>
      <p className="mt-3 max-w-md text-stone-600">
        This field lies fallow — the page you're looking for doesn't exist or has been harvested.
      </p>
      <div className="mt-8">
        <Link to="/">
          <Button size="lg">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
