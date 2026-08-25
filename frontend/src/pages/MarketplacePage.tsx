import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Leaf, PackageSearch, Plus, RotateCcw } from 'lucide-react';
import type { CropCategory, Listing } from '../types';
import { CATEGORY_OPTIONS } from '../data/crops';
import { DISTRICT_CLIMATE } from '../data/weather';
import {
  deleteListing,
  getListings,
  markAsSold,
} from '../services/listingService';
import { useAuth } from '../contexts/AuthContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import CropCard from '../components/marketplace/CropCard';
import ListingForm from '../components/marketplace/ListingForm';

const STATES = Array.from(new Set(DISTRICT_CLIMATE.map((d) => d.state))).sort();

export default function MarketplacePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [listings, setListings] = useState<Listing[] | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CropCategory | 'all'>('all');
  const [stateName, setStateName] = useState('all');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [flash, setFlash] = useState('');

  const loadListings = useCallback(async () => {
    setListings(null);
    const rows = await getListings({
      search,
      category,
      state: stateName,
      organicOnly,
    });
    setListings(rows);
  }, [search, category, stateName, organicOnly]);

  useEffect(() => {
    void loadListings();
  }, [loadListings]);

  useEffect(() => {
    if (searchParams.get('sell') === '1') {
      if (user) {
        setSellOpen(true);
      } else {
        navigate('/login', { state: { from: '/marketplace' } });
      }
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, user, navigate, setSearchParams]);

  const hasFilters =
    search !== '' || category !== 'all' || stateName !== 'all' || organicOnly;

  const handleCreated = (listing: Listing) => {
    setSellOpen(false);
    setFlash(`Listing published — ${listing.cropName} (${listing.quantity} ${listing.unit}).`);
    void loadListings();
    window.setTimeout(() => setFlash(''), 5000);
  };

  const handleMarkSold = async (listing: Listing) => {
    if (!user) return;
    await markAsSold(listing.id, user.id);
    void loadListings();
  };

  const handleDelete = async (listing: Listing) => {
    if (!user) return;
    await deleteListing(listing.id, user.id);
    void loadListings();
  };

  const sellButton = useMemo(() => {
    if (!user) {
      return (
        <Button
          leftIcon={<Plus size={16} />}
          onClick={() => navigate('/login', { state: { from: '/marketplace' } })}
        >
          Sell your produce
        </Button>
      );
    }
    return (
      <Button leftIcon={<Plus size={16} />} onClick={() => setSellOpen(true)}>
        Sell your produce
      </Button>
    );
  }, [user, navigate]);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Produce Marketplace
          </h1>
          <p className="mt-2 max-w-xl text-stone-600">
            Fresh lots listed directly by verified farmers. Prices are farmer-set — compare with{' '}
            <Link to="/prices" className="font-medium text-brand-700 underline-offset-2 hover:underline">
              live mandi rates
            </Link>{' '}
            before you bid.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {!user && <Badge tone="amber">Sign in to sell</Badge>}
          {sellButton}
        </div>
      </div>

      {flash && (
        <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800">
          {flash}
        </div>
      )}

      <div className="mt-8 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-card md:grid-cols-4">
        <Input
          placeholder="Search crop, variety, place…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search listings"
        />
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value as CropCategory | 'all')}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </Select>
        <Select
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          aria-label="Filter by state"
        >
          <option value="all">All states</option>
          {STATES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
        <div className="flex items-center justify-between gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-700">
            <input
              type="checkbox"
              checked={organicOnly}
              onChange={(e) => setOrganicOnly(e.target.checked)}
              className="h-4 w-4 accent-brand-700"
            />
            <Leaf size={15} className="text-brand-600" />
            Organic only
          </label>
          {hasFilters && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setSearch('');
                setCategory('all');
                setStateName('all');
                setOrganicOnly(false);
              }}
            >
              <RotateCcw size={14} /> Reset
            </Button>
          )}
        </div>
      </div>

      {!listings ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : listings.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<PackageSearch size={26} />}
            title={hasFilters ? 'No lots match your filters' : 'No active listings right now'}
            description={
              hasFilters
                ? 'Try widening your search — new produce is listed every morning.'
                : 'Be the first to list your harvest and reach buyers across India.'
            }
            action={
              user ? (
                <Button onClick={() => setSellOpen(true)} leftIcon={<Plus size={16} />}>
                  List your produce
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <>
          <p className="mb-4 mt-8 text-sm text-stone-500">
            Showing <span className="font-semibold text-stone-800">{listings.length}</span> active{' '}
            {listings.length === 1 ? 'lot' : 'lots'}
          </p>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing) => (
              <CropCard
                key={listing.id}
                listing={listing}
                isOwner={!!user && user.id === listing.farmerId}
                onMarkSold={handleMarkSold}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </>
      )}

      {user && (
        <Modal
          open={sellOpen}
          onClose={() => setSellOpen(false)}
          title="Sell your produce"
          description="Buyers see this instantly. You can mark it sold anytime."
          maxWidthClass="max-w-2xl"
        >
          <ListingForm user={user} onCreated={handleCreated} />
        </Modal>
      )}
    </div>
  );
}
