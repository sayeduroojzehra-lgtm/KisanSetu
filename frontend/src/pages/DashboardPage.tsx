import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Banknote,
  CloudSun,
  IndianRupee,
  Package,
  PackageSearch,
  Plus,
  Scale,
  Store,
  Trash2,
} from 'lucide-react';
import type { Listing } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { deleteListing, getListings, markAsSold } from '../services/listingService';
import { getTopMovers } from '../services/priceService';
import type { MandiPrice } from '../types';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import CropAvatar from '../components/ui/CropAvatar';
import EmptyState from '../components/ui/EmptyState';
import Spinner from '../components/ui/Spinner';
import StatCard from '../components/ui/StatCard';
import TrendPill from '../components/ui/TrendPill';
import { formatCompactINR, formatCurrency } from '../utils/format';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [myListings, setMyListings] = useState<Listing[] | null>(null);
  const [movers, setMovers] = useState<MandiPrice[] | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void getListings({ sellerId: user.id }).then((rows) => {
      if (active) setMyListings(rows);
    });
    void getTopMovers(4).then((rows) => {
      if (active) setMovers(rows);
    });
    return () => {
      active = false;
    };
  }, [user]);

  const stats = useMemo(() => {
    const rows = myListings ?? [];
    const active = rows.filter((r) => r.status === 'active');
    return {
      activeCount: active.length,
      stock: active.reduce((sum, r) => sum + r.quantity, 0),
      value: active.reduce((sum, r) => sum + r.quantity * r.pricePerUnit, 0),
      soldCount: rows.filter((r) => r.status === 'sold').length,
    };
  }, [myListings]);

  if (!user) return null;

  async function toggleSold(listing: Listing) {
    await markAsSold(listing.id, user!.id);
    setMyListings(await getListings({ sellerId: user!.id }));
  }

  async function remove(listing: Listing) {
    await deleteListing(listing.id, user!.id);
    setMyListings(await getListings({ sellerId: user!.id }));
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-stone-500">Namaste 🙏</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            {user.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge tone={user.role === 'farmer' ? 'green' : 'blue'}>{user.role}</Badge>
            {user.district && user.state && (
              <span className="text-sm text-stone-500">
                {user.district}, {user.state}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<CloudSun size={15} />}
            onClick={() => navigate('/weather')}
          >
            Weather
          </Button>
          <Button variant="outline" size="sm" onClick={logout}>
            Sign out
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Store size={20} />} label="Active listings" value={`${stats.activeCount}`} />
        <StatCard
          icon={<Scale size={20} />}
          label="Stock listed"
          value={`${stats.stock.toLocaleString('en-IN')} qtl`}
          tone="blue"
        />
        <StatCard
          icon={<IndianRupee size={20} />}
          label="Est. listing value"
          value={formatCompactINR(stats.value)}
          tone="amber"
        />
        <StatCard icon={<Banknote size={20} />} label="Lots sold" value={`${stats.soldCount}`} tone="red" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-stone-900">
              {user.role === 'farmer' ? 'Your produce listings' : 'Saved sellers'}
            </h2>
            {user.role === 'farmer' && (
              <Button
                size="sm"
                onClick={() => navigate('/marketplace?sell=1')}
                leftIcon={<Plus size={15} />}
              >
                New listing
              </Button>
            )}
          </div>

          {!myListings ? (
            <div className="flex justify-center py-14">
              <Spinner size="lg" />
            </div>
          ) : user.role !== 'farmer' ? (
            <EmptyState
              icon={<PackageSearch size={26} />}
              title="Buyer tools are on the way"
              description="Watchlists and bid management arrive in the next release. Meanwhile, browse the marketplace."
              action={
                <Button onClick={() => navigate('/marketplace')}>Browse marketplace</Button>
              }
            />
          ) : myListings.length === 0 ? (
            <EmptyState
              icon={<Package size={26} />}
              title="No listings yet"
              description="Publish your first lot and reach thousands of verified buyers across India — free of cost."
              action={
                <Button
                  onClick={() => navigate('/marketplace?sell=1')}
                  leftIcon={<Plus size={16} />}
                >
                  Sell your first lot
                </Button>
              }
            />
          ) : (
            <ul className="space-y-3">
              {myListings.map((listing) => (
                <li key={listing.id}>
                  <Card className="flex items-center gap-4 p-4">
                    <CropAvatar
                      icon="🌾"
                      gradient="from-brand-200 to-brand-500"
                      className="hidden h-12 w-12 shrink-0 rounded-lg text-xl sm:flex"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-semibold text-stone-900">
                          {listing.cropName}
                          <span className="ml-1.5 font-normal text-stone-500">{listing.variety}</span>
                        </p>
                        {listing.status === 'sold' ? (
                          <Badge tone="gray">Sold</Badge>
                        ) : (
                          <Badge tone="green">Active</Badge>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-stone-500">
                        {formatCurrency(listing.pricePerUnit)}/{listing.unit} ·{' '}
                        {listing.quantity.toLocaleString('en-IN')} {listing.unit} ·{' '}
                        {listing.district}
                      </p>
                    </div>
                    <div className="hidden text-right sm:block">
                      <p className="font-display text-base font-bold text-stone-900">
                        {formatCompactINR(listing.quantity * listing.pricePerUnit)}
                      </p>
                      <p className="text-[11px] uppercase tracking-wide text-stone-400">lot value</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        size="sm"
                        variant={listing.status === 'sold' ? 'secondary' : 'outline'}
                        onClick={() => void toggleSold(listing)}
                      >
                        {listing.status === 'sold' ? 'Reopen' : 'Sold'}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-label={`Delete ${listing.cropName} listing`}
                        onClick={() => void remove(listing)}
                      >
                        <Trash2 size={15} className="text-red-500" />
                      </Button>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="lg:col-span-2">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-stone-900">Market snapshot</h2>
              <Link to="/prices" className="text-sm font-medium text-brand-700 hover:underline">
                All rates
              </Link>
            </div>
            {!movers ? (
              <div className="flex justify-center py-10">
                <Spinner />
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-stone-100">
                {movers.map((m) => (
                  <li key={m.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-semibold text-stone-900">{m.cropName}</p>
                      <p className="text-xs text-stone-500">
                        {m.mandi}, {m.state}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-stone-900">
                        ₹{m.modalPrice.toLocaleString('en-IN')}
                      </p>
                      <TrendPill percent={m.changePercent} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/prices" className="mt-2 block">
              <Button variant="outline" size="sm" className="w-full">
                Open mandi prices
              </Button>
            </Link>
          </Card>

          <Card className="mt-4 border-brand-200 bg-brand-50/60 p-5">
            <h3 className="font-display text-base font-semibold text-brand-900">
              Tip of the day
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-800">
              Lots priced within 5% of the modal mandi rate sell about twice as fast. Check the{' '}
              <Link to="/prices" className="font-semibold underline underline-offset-2">
                price trends
              </Link>{' '}
              before you publish a listing.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
