import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Landmark, ScrollText } from 'lucide-react';
import type { Scheme, SchemeCategory } from '../types';
import { SCHEME_CATEGORIES, countByCategory } from '../data/schemes';
import { getSchemes } from '../services/schemeService';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import Spinner from '../components/ui/Spinner';

const CATEGORY_TONES: Record<SchemeCategory, 'green' | 'amber' | 'blue' | 'purple' | 'red' | 'gray'> = {
  subsidy: 'green',
  insurance: 'blue',
  credit: 'purple',
  equipment: 'amber',
  training: 'red',
  market: 'gray',
};

export default function SchemesPage() {
  const [category, setCategory] = useState<SchemeCategory | 'all'>('all');
  const [schemes, setSchemes] = useState<Scheme[] | null>(null);
  const [activeScheme, setActiveScheme] = useState<Scheme | null>(null);

  useEffect(() => {
    let active = true;
    setSchemes(null);
    getSchemes(category).then((rows) => {
      if (active) setSchemes(rows);
    });
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Government Schemes for Farmers
        </h1>
        <p className="mt-3 text-stone-600">
          Central schemes explained in plain language — what you get, who qualifies and exactly
          where to apply. Always apply through the official portal linked here.
        </p>
      </div>

      <div className="no-scrollbar mt-8 flex snap-x gap-2 overflow-x-auto pb-2">
        {SCHEME_CATEGORIES.map((c) => (
          <button
            key={c.value}
            onClick={() => setCategory(c.value)}
            className={`shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              category === c.value
                ? 'border-brand-700 bg-brand-700 text-white shadow-sm'
                : 'border-stone-300 bg-white text-stone-600 hover:border-brand-400 hover:text-brand-700'
            }`}
          >
            {c.label}
            <span
              className={`ml-1.5 text-xs ${category === c.value ? 'text-brand-100' : 'text-stone-400'}`}
            >
              ({countByCategory(c.value)})
            </span>
          </button>
        ))}
      </div>

      {!schemes ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : schemes.length === 0 ? (
        <div className="mt-8">
          <EmptyState icon={<ScrollText size={26} />} title="No schemes in this category yet" />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {schemes.map((scheme) => (
            <Card key={scheme.id} className="flex flex-col p-6 transition-shadow hover:shadow-lift">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={CATEGORY_TONES[scheme.category]}>{scheme.category}</Badge>
                <Badge tone="blue">{scheme.ministry.split('·')[0]!.trim()}</Badge>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-stone-900">
                {scheme.title}
              </h3>
              <p className="text-xs font-medium text-brand-700">{scheme.titleHi}</p>
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-stone-600">
                {scheme.description}
              </p>
              <ul className="mt-4 space-y-1.5">
                {scheme.benefits.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-stone-600">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-600" />
                    <span className="line-clamp-1">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-stone-100 pt-4">
                <Button variant="outline" onClick={() => setActiveScheme(scheme)}>
                  View details & apply
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={!!activeScheme}
        onClose={() => setActiveScheme(null)}
        title={activeScheme?.title ?? ''}
        description={activeScheme?.titleHi}
        maxWidthClass="max-w-xl"
      >
        {activeScheme && (
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge tone={CATEGORY_TONES[activeScheme.category]}>{activeScheme.category}</Badge>
              <Badge tone="blue">{activeScheme.ministry}</Badge>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-700">{activeScheme.description}</p>

            <h4 className="mt-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-800">
              <Landmark size={15} /> Key benefits
            </h4>
            <ul className="mt-2 space-y-2">
              {activeScheme.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" />
                  {b}
                </li>
              ))}
            </ul>

            <h4 className="mt-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-800">
              <ScrollText size={15} /> Who can apply
            </h4>
            <ul className="mt-2 space-y-2">
              {activeScheme.eligibility.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sky-600" />
                  {e}
                </li>
              ))}
            </ul>

            {activeScheme.note && (
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-harvest-50 p-3 text-xs leading-relaxed text-harvest-800">
                <Clock size={15} className="mt-0.5 shrink-0" />
                {activeScheme.note}
              </p>
            )}

            <div className="mt-6 border-t border-stone-100 pt-4">
              <a href={activeScheme.applyUrl} target="_blank" rel="noreferrer noopener">
                <Button leftIcon={<ExternalLink size={16} />}>
                  Apply on official portal
                </Button>
              </a>
              <p className="mt-2 break-all text-xs text-stone-400">{activeScheme.applyUrl}</p>
              <p className="mt-1 text-xs text-stone-400">
                KisanSetu never charges for scheme applications. Beware of agents asking for money.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
