import type { Crop, CropCategory } from '../types';

export const CATEGORY_META: Record<CropCategory, { label: string }> = {
  cereals: { label: 'Cereals & Grains' },
  pulses: { label: 'Pulses' },
  vegetables: { label: 'Vegetables' },
  fruits: { label: 'Fruits' },
  oilseeds: { label: 'Oilseeds' },
  spices: { label: 'Spices' },
  'cash-crops': { label: 'Cash Crops' },
};

export const CATEGORY_OPTIONS = (Object.keys(CATEGORY_META) as CropCategory[]).map(
  (value) => ({ value, label: CATEGORY_META[value].label }),
);

export const CROPS: Crop[] = [
  { id: 'wheat', name: 'Wheat', nameHi: 'गेहूँ', category: 'cereals', unit: 'quintal', season: 'Rabi', durationDays: 125, icon: '🌾', gradient: 'from-amber-300 to-yellow-600' },
  { id: 'paddy', name: 'Paddy (Rice)', nameHi: 'धान', category: 'cereals', unit: 'quintal', season: 'Kharif', durationDays: 140, icon: '🌾', gradient: 'from-lime-300 to-green-600' },
  { id: 'maize', name: 'Maize', nameHi: 'मक्का', category: 'cereals', unit: 'quintal', season: 'Kharif / Rabi', durationDays: 95, icon: '🌽', gradient: 'from-yellow-300 to-amber-500' },
  { id: 'bajra', name: 'Pearl Millet (Bajra)', nameHi: 'बाजरा', category: 'cereals', unit: 'quintal', season: 'Kharif', durationDays: 80, icon: '🌾', gradient: 'from-stone-300 to-amber-700' },
  { id: 'jowar', name: 'Sorghum (Jowar)', nameHi: 'ज्वार', category: 'cereals', unit: 'quintal', season: 'Kharif / Rabi', durationDays: 110, icon: '🌾', gradient: 'from-orange-200 to-amber-600' },
  { id: 'barley', name: 'Barley', nameHi: 'जौ', category: 'cereals', unit: 'quintal', season: 'Rabi', durationDays: 115, icon: '🌾', gradient: 'from-yellow-200 to-yellow-600' },
  { id: 'chana', name: 'Chickpea (Chana)', nameHi: 'चना', category: 'pulses', unit: 'quintal', season: 'Rabi', durationDays: 105, icon: '🫘', gradient: 'from-amber-200 to-orange-500' },
  { id: 'toor', name: 'Pigeon Pea (Toor)', nameHi: 'तूर/अरहर', category: 'pulses', unit: 'quintal', season: 'Kharif', durationDays: 160, icon: '🫘', gradient: 'from-lime-200 to-emerald-600' },
  { id: 'moong', name: 'Green Gram (Moong)', nameHi: 'मूंग', category: 'pulses', unit: 'quintal', season: 'Kharif / Summer', durationDays: 65, icon: '🫘', gradient: 'from-green-200 to-green-600' },
  { id: 'urad', name: 'Black Gram (Urad)', nameHi: 'उड़द', category: 'pulses', unit: 'quintal', season: 'Kharif', durationDays: 75, icon: '🫘', gradient: 'from-stone-300 to-stone-600' },
  { id: 'masoor', name: 'Lentil (Masoor)', nameHi: 'मसूर', category: 'pulses', unit: 'quintal', season: 'Rabi', durationDays: 115, icon: '🫘', gradient: 'from-orange-200 to-red-500' },
  { id: 'potato', name: 'Potato', nameHi: 'आलू', category: 'vegetables', unit: 'quintal', season: 'Rabi', durationDays: 95, icon: '🥔', gradient: 'from-amber-100 to-amber-600' },
  { id: 'onion', name: 'Onion', nameHi: 'प्याज़', category: 'vegetables', unit: 'quintal', season: 'Kharif / Rabi', durationDays: 110, icon: '🧅', gradient: 'from-rose-200 to-purple-500' },
  { id: 'tomato', name: 'Tomato', nameHi: 'टमाटर', category: 'vegetables', unit: 'quintal', season: 'Year-round', durationDays: 90, icon: '🍅', gradient: 'from-red-300 to-red-600' },
  { id: 'cauliflower', name: 'Cauliflower', nameHi: 'फूलगोभी', category: 'vegetables', unit: 'quintal', season: 'Rabi', durationDays: 85, icon: '🥦', gradient: 'from-slate-100 to-slate-400' },
  { id: 'cabbage', name: 'Cabbage', nameHi: 'पत्तागोभी', category: 'vegetables', unit: 'quintal', season: 'Rabi', durationDays: 90, icon: '🥬', gradient: 'from-green-200 to-teal-600' },
  { id: 'okra', name: 'Okra (Bhindi)', nameHi: 'भिंडी', category: 'vegetables', unit: 'quintal', season: 'Kharif / Summer', durationDays: 60, icon: '🌿', gradient: 'from-emerald-200 to-emerald-600' },
  { id: 'brinjal', name: 'Brinjal', nameHi: 'बैंगन', category: 'vegetables', unit: 'quintal', season: 'Year-round', durationDays: 100, icon: '🍆', gradient: 'from-purple-300 to-violet-700' },
  { id: 'banana', name: 'Banana', nameHi: 'केला', category: 'fruits', unit: 'quintal', season: 'Year-round', durationDays: 330, icon: '🍌', gradient: 'from-yellow-200 to-yellow-500' },
  { id: 'mango', name: 'Mango', nameHi: 'आम', category: 'fruits', unit: 'quintal', season: 'Summer', durationDays: 150, icon: '🥭', gradient: 'from-amber-200 to-orange-500' },
  { id: 'apple', name: 'Apple', nameHi: 'सेब', category: 'fruits', unit: 'quintal', season: 'Autumn', durationDays: 210, icon: '🍎', gradient: 'from-red-200 to-rose-600' },
  { id: 'grapes', name: 'Grapes', nameHi: 'अंगूर', category: 'fruits', unit: 'quintal', season: 'Winter–Spring', durationDays: 170, icon: '🍇', gradient: 'from-fuchsia-200 to-purple-600' },
  { id: 'guava', name: 'Guava', nameHi: 'अमरूद', category: 'fruits', unit: 'quintal', season: 'Winter', durationDays: 180, icon: '🍐', gradient: 'from-lime-200 to-green-500' },
  { id: 'groundnut', name: 'Groundnut', nameHi: 'मूंगफली', category: 'oilseeds', unit: 'quintal', season: 'Kharif / Rabi', durationDays: 110, icon: '🥜', gradient: 'from-amber-100 to-amber-500' },
  { id: 'mustard', name: 'Mustard', nameHi: 'सरसों', category: 'oilseeds', unit: 'quintal', season: 'Rabi', durationDays: 120, icon: '🌼', gradient: 'from-yellow-200 to-yellow-600' },
  { id: 'soybean', name: 'Soybean', nameHi: 'सोयाबीन', category: 'oilseeds', unit: 'quintal', season: 'Kharif', durationDays: 100, icon: '🌱', gradient: 'from-green-200 to-emerald-600' },
  { id: 'sunflower', name: 'Sunflower', nameHi: 'सूरजमुखी', category: 'oilseeds', unit: 'quintal', season: 'Rabi', durationDays: 105, icon: '🌻', gradient: 'from-yellow-200 to-amber-500' },
  { id: 'turmeric', name: 'Turmeric', nameHi: 'हल्दी', category: 'spices', unit: 'quintal', season: 'Kharif', durationDays: 270, icon: '🫚', gradient: 'from-amber-200 to-orange-600' },
  { id: 'red-chilli', name: 'Dry Chilli', nameHi: 'लाल मिर्च', category: 'spices', unit: 'quintal', season: 'Kharif', durationDays: 180, icon: '🌶️', gradient: 'from-red-300 to-red-700' },
  { id: 'coriander-seed', name: 'Coriander Seed', nameHi: 'धनिया', category: 'spices', unit: 'quintal', season: 'Rabi', durationDays: 110, icon: '🌿', gradient: 'from-lime-200 to-amber-500' },
  { id: 'fenugreek', name: 'Fenugreek (Methi)', nameHi: 'मेथी', category: 'spices', unit: 'quintal', season: 'Rabi', durationDays: 120, icon: '🍃', gradient: 'from-green-200 to-yellow-600' },
  { id: 'cotton', name: 'Cotton', nameHi: 'कपास', category: 'cash-crops', unit: 'quintal', season: 'Kharif', durationDays: 180, icon: '☁️', gradient: 'from-slate-100 to-stone-400' },
  { id: 'sugarcane', name: 'Sugarcane', nameHi: 'गन्ना', category: 'cash-crops', unit: 'quintal', season: 'Annual', durationDays: 360, icon: '🎋', gradient: 'from-emerald-200 to-green-700' },
  { id: 'jute', name: 'Jute', nameHi: 'जूट', category: 'cash-crops', unit: 'quintal', season: 'Kharif', durationDays: 120, icon: '🪢', gradient: 'from-amber-200 to-yellow-800' },
];

export function getCropById(id: string): Crop | undefined {
  return CROPS.find((c) => c.id === id);
}
