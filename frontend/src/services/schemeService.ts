import type { Scheme, SchemeCategory } from '../types';
import { SCHEMES } from '../data/schemes';
import { delay } from './storage';

export async function getSchemes(category: SchemeCategory | 'all' = 'all'): Promise<Scheme[]> {
  await delay(220);
  if (category === 'all') return [...SCHEMES];
  return SCHEMES.filter((s) => s.category === category);
}

export async function getSchemeById(id: string): Promise<Scheme | undefined> {
  await delay(120);
  return SCHEMES.find((s) => s.id === id);
}
