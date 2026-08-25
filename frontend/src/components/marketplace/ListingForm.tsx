import { useState } from 'react';
import type { FormEvent } from 'react';
import { QualityGrade } from '../../types';
import type { Listing, NewListingInput, User } from '../../types';
import { CROPS, CATEGORY_META } from '../../data/crops';
import { DISTRICT_CLIMATE } from '../../data/weather';
import { createListing } from '../../services/listingService';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';

interface ListingFormProps {
  user: User;
  onCreated: (listing: Listing) => void;
}

const GRADE_OPTIONS: { value: QualityGrade; label: string }[] = [
  { value: 'A', label: 'A — Premium' },
  { value: 'B', label: 'B — Standard' },
  { value: 'C', label: 'C — Economy' },
];

export default function ListingForm({ user, onCreated }: ListingFormProps) {
  const [cropId, setCropId] = useState('');
  const [variety, setVariety] = useState('');
  const [quantity, setQuantity] = useState('');
  const [pricePerUnit, setPricePerUnit] = useState('');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('A');
  const [district, setDistrict] = useState(user.district ?? '');
  const [stateName, setStateName] = useState(user.state ?? '');
  const [description, setDescription] = useState('');
  const [organic, setOrganic] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const selectedCrop = CROPS.find((c) => c.id === cropId);
  const stateOptions = Array.from(new Set(DISTRICT_CLIMATE.map((d) => d.state))).sort();
  const districtOptions = DISTRICT_CLIMATE.filter((d) => !stateName || d.state === stateName);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!cropId) next.cropId = 'Select the crop you are selling.';
    if (!variety.trim()) next.variety = 'Variety is required (e.g., Lokwan, Kufri Jyoti).';
    if (!(Number(quantity) > 0)) next.quantity = 'Enter quantity in quintals.';
    if (!(Number(pricePerUnit) > 0)) next.pricePerUnit = 'Enter your expected price per quintal.';
    if (!stateName) next.state = 'Select your state.';
    if (!district.trim()) next.district = 'Enter your district or nearest market town.';
    if (description.trim().length < 10)
      next.description = 'Add a short note for buyers (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setServerError('');
    try {
      const input: NewListingInput = {
        cropId,
        variety,
        quantity: Number(quantity),
        pricePerUnit: Number(pricePerUnit),
        qualityGrade,
        district,
        state: stateName,
        description,
        organic,
      };
      const listing = await createListing(input, user);
      onCreated(listing);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not publish listing.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Crop"
          required
          value={cropId}
          onChange={(e) => setCropId(e.target.value)}
          error={errors.cropId}
        >
          <option value="">Choose a crop…</option>
          {Object.entries(CATEGORY_META).map(([key, meta]) => (
            <optgroup key={key} label={meta.label}>
              {CROPS.filter((c) => c.category === key).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.nameHi})
                </option>
              ))}
            </optgroup>
          ))}
        </Select>

        <Input
          label="Variety"
          required
          placeholder="e.g., Sharbati, Nashik Red"
          value={variety}
          onChange={(e) => setVariety(e.target.value)}
          error={errors.variety}
        />

        <Input
          label={`Quantity${selectedCrop ? ` (${selectedCrop.unit})` : ' (quintal)'}`}
          required
          type="number"
          min="0"
          step="any"
          placeholder="e.g., 120"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          error={errors.quantity}
        />

        <Input
          label="Expected price (₹ per quintal)"
          required
          type="number"
          min="0"
          step="any"
          placeholder="e.g., 2450"
          value={pricePerUnit}
          onChange={(e) => setPricePerUnit(e.target.value)}
          error={errors.pricePerUnit}
          hint={
            selectedCrop
              ? `${selectedCrop.season} crop · typical duration ${selectedCrop.durationDays} days`
              : undefined
          }
        />

        <Select
          label="State"
          required
          value={stateName}
          onChange={(e) => {
            setStateName(e.target.value);
            setDistrict('');
          }}
          error={errors.state}
        >
          <option value="">Choose a state…</option>
          {stateOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>

        <Input
          label="District / Market town"
          required
          list="ks-district-options"
          placeholder="e.g., Nashik"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          error={errors.district}
        />
        <datalist id="ks-district-options">
          {districtOptions.map((d) => (
            <option key={d.district} value={d.district} />
          ))}
        </datalist>

        <Select
          label="Quality grade"
          value={qualityGrade}
          onChange={(e) => setQualityGrade(e.target.value as QualityGrade)}
        >
          {GRADE_OPTIONS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </Select>

        <label className="flex items-center gap-2.5 self-end rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={organic}
            onChange={(e) => setOrganic(e.target.checked)}
            className="h-4 w-4 accent-brand-700"
          />
          This produce is certified organic
        </label>
      </div>

      <Textarea
        label="Description for buyers"
        required
        rows={3}
        placeholder="Moisture %, grading, packing, transport availability…"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
      />

      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-2 border-t border-stone-100 pt-3">
        <Button type="submit" loading={submitting}>
          Publish listing
        </Button>
      </div>
    </form>
  );
}
