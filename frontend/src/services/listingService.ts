import type { Listing, ListingFilter, NewListingInput, User } from '../types';
import { CROPS, getCropById } from '../data/crops';
import { SEED_LISTINGS } from '../data/listings';
import { delay, readJson, uid, writeJson } from './storage';

const LISTINGS_KEY = 'ks_listings';

function loadListings(): Listing[] {
  const stored = readJson<Listing[]>(LISTINGS_KEY, []);
  if (stored.length === 0) {
    writeJson(LISTINGS_KEY, SEED_LISTINGS);
    return [...SEED_LISTINGS];
  }
  return stored;
}

function saveListings(listings: Listing[]): void {
  writeJson(LISTINGS_KEY, listings);
}

export async function getListings(filter: ListingFilter = {}): Promise<Listing[]> {
  await delay();
  let listings = loadListings();

  if (filter.sellerId) {
    listings = listings.filter((l) => l.farmerId === filter.sellerId);
  } else {
    listings = listings.filter((l) => l.status === 'active');
  }

  const search = filter.search?.trim().toLowerCase();
  if (search) {
    listings = listings.filter((l) =>
      [l.cropName, l.variety, l.district, l.state, l.farmerName]
        .join(' ')
        .toLowerCase()
        .includes(search),
    );
  }

  if (filter.category && filter.category !== 'all') {
    const idsInCategory = new Set(
      CROPS.filter((c) => c.category === filter.category).map((c) => c.id),
    );
    listings = listings.filter((l) => idsInCategory.has(l.cropId));
  }

  if (filter.state && filter.state !== 'all') {
    listings = listings.filter((l) => l.state === filter.state);
  }

  if (filter.organicOnly) {
    listings = listings.filter((l) => l.organic);
  }

  return [...listings].sort((a, b) => b.listedAt.localeCompare(a.listedAt));
}

export async function createListing(input: NewListingInput, user: User): Promise<Listing> {
  await delay();
  const crop = getCropById(input.cropId);
  if (!crop) throw new Error('Please choose a valid crop.');
  const listing: Listing = {
    id: uid('lst-'),
    cropId: crop.id,
    cropName: crop.name,
    variety: input.variety.trim(),
    quantity: input.quantity,
    unit: crop.unit,
    pricePerUnit: input.pricePerUnit,
    qualityGrade: input.qualityGrade,
    district: input.district.trim(),
    state: input.state,
    farmerId: user.id,
    farmerName: user.name,
    farmerPhone: user.phone,
    description: input.description.trim(),
    organic: input.organic,
    status: 'active',
    listedAt: new Date().toISOString(),
  };
  const listings = loadListings();
  listings.unshift(listing);
  saveListings(listings);
  return listing;
}

export async function markAsSold(id: string, userId: string): Promise<void> {
  await delay(180);
  const listings = loadListings();
  const index = listings.findIndex((l) => l.id === id);
  if (index === -1) throw new Error('Listing not found.');
  if (listings[index]!.farmerId !== userId) throw new Error('You can only update your own listings.');
  listings[index]!.status = listings[index]!.status === 'sold' ? 'active' : 'sold';
  saveListings(listings);
}

export async function deleteListing(id: string, userId: string): Promise<void> {
  await delay(180);
  const listings = loadListings();
  const index = listings.findIndex((l) => l.id === id);
  if (index === -1) throw new Error('Listing not found.');
  if (listings[index]!.farmerId !== userId) throw new Error('You can only delete your own listings.');
  listings.splice(index, 1);
  saveListings(listings);
}
