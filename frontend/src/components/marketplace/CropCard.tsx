import { useState } from 'react';
import { BadgeCheck, Leaf, MapPin, Package, Trash2 } from 'lucide-react';
import type { Listing } from '../../types';
import { getCropById } from '../../data/crops';
import { formatCurrency, timeAgo } from '../../utils/format';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface CropCardProps {
  listing: Listing;
  isOwner: boolean;
  onMarkSold?: (listing: Listing) => void;
  onDelete?: (listing: Listing) => void;
}

export default function CropCard({ listing, isOwner, onMarkSold, onDelete }: CropCardProps) {
  const crop = getCropById(listing.cropId);
  const [requested, setRequested] = useState(false);
  const sold = listing.status === 'sold';

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className="relative">
        <div
          className={`flex h-36 items-center justify-center bg-gradient-to-br text-6xl ${
            crop?.gradient ?? 'from-brand-200 to-brand-500'
          }`}
          aria-hidden="true"
        >
          <span className={sold ? 'opacity-40' : ''}>{crop?.icon ?? '🌾'}</span>
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          {listing.organic && (
            <Badge tone="green" className="bg-white/90 backdrop-blur">
              <Leaf size={12} /> Organic
            </Badge>
          )}
          <Badge tone="amber" className="bg-white/90 backdrop-blur">
            Grade {listing.qualityGrade}
          </Badge>
        </div>
        {sold && (
          <div className="absolute right-3 top-3">
            <Badge tone="gray">Sold</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold leading-tight text-stone-900">
              {listing.cropName}
            </h3>
            <p className="text-sm text-stone-500">{listing.variety}</p>
          </div>
          <p className="text-right">
            <span className="block font-display text-lg font-bold text-brand-800">
              {formatCurrency(listing.pricePerUnit)}
            </span>
            <span className="text-xs text-stone-500">per {listing.unit}</span>
          </p>
        </div>

        <div className="mt-3 flex items-center gap-4 text-sm text-stone-600">
          <span className="inline-flex items-center gap-1.5">
            <Package size={14} className="text-stone-400" />
            {listing.quantity.toLocaleString('en-IN')} {listing.unit} available
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} />
            {listing.district}, {listing.state}
          </span>
          <span>{timeAgo(listing.listedAt)}</span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {listing.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3">
          <span className="inline-flex items-center gap-1.5 text-sm text-stone-700">
            <BadgeCheck size={16} className="text-brand-600" />
            {isOwner ? 'You' : listing.farmerName}
          </span>

          {isOwner ? (
            <div className="flex items-center gap-1.5">
              {!sold && onMarkSold && (
                <Button size="sm" variant="secondary" onClick={() => onMarkSold(listing)}>
                  Mark sold
                </Button>
              )}
              {onDelete && (
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Delete ${listing.cropName} listing`}
                  onClick={() => onDelete(listing)}
                >
                  <Trash2 size={15} className="text-red-500" />
                </Button>
              )}
            </div>
          ) : sold ? (
            <Badge tone="gray">Lot closed</Badge>
          ) : requested ? (
            <Badge tone="green">Request sent ✓</Badge>
          ) : (
            <Button size="sm" onClick={() => setRequested(true)}>
              Contact farmer
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
