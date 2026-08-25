import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  CloudSun,
  GraduationCap,
  IndianRupee,
  Landmark,
  ShieldCheck,
  Star,
  Store,
} from 'lucide-react';
import type { MandiPrice } from '../types';
import { getTopMovers } from '../services/priceService';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import TrendPill from '../components/ui/TrendPill';
import Spinner from '../components/ui/Spinner';

const FEATURES = [
  {
    icon: <Store size={20} />,
    title: 'Direct marketplace',
    description:
      'List your produce with grade and photos, reach verified buyers across states, and negotiate on your own terms.',
    to: '/marketplace',
  },
  {
    icon: <IndianRupee size={20} />,
    title: 'Live mandi prices',
    description:
      'Daily arrivals and modal prices from major mandis, with 30-day trend charts so you sell when the rate is right.',
    to: '/prices',
  },
  {
    icon: <CloudSun size={20} />,
    title: 'Weather & alerts',
    description:
      'Hyperlocal seven-day forecasts with farm-specific advisories on irrigation, spraying and harvest windows.',
    to: '/weather',
  },
  {
    icon: <Landmark size={20} />,
    title: 'Government schemes',
    description:
      'PM-KISAN, crop insurance, KCC and more — check eligibility and apply through official portals in minutes.',
    to: '/schemes',
  },
  {
    icon: <GraduationCap size={20} />,
    title: 'Expert advisory',
    description:
      'Ask agronomists about pests, soil or irrigation in your language and get answers within hours.',
    to: '/advisory',
  },
  {
    icon: <ShieldCheck size={20} />,
    title: 'Safe payments',
    description:
      'Buyers are KYC-verified and settlement is escrow-backed, so payment reaches you the same day produce is dispatched.',
    to: '/register',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Create a free profile',
    description:
      'Register with just your mobile number and village details. No charges, no paperwork.',
  },
  {
    number: '02',
    title: 'List your produce',
    description:
      'Add crop, variety, quantity and expected price. Buyers nearby and across India see it instantly.',
  },
  {
    number: '03',
    title: 'Accept the best bid',
    description:
      'Compare offers against live mandi rates, accept the best one, and get paid securely before dispatch.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Onion rates used to be pure gamble at Lasalgaon. Now I check the trend chart every morning and list only when the price is climbing. Last season I earned ₹1.8 lakh more.',
    name: 'Ramesh Patil',
    place: 'Onion farmer · Nashik, Maharashtra',
  },
  {
    quote:
      'The weather alerts saved my wheat — we got a rust warning three days early and sprayed in time. My whole jatha of neighbours now uses KisanSetu.',
    name: 'Sukhvinder Singh',
    place: 'Wheat & paddy · Ludhiana, Punjab',
  },
  {
    quote:
      'I applied for PM-KISAN through the schemes page after missing two installments. The eligibility checklist made everything clear in five minutes.',
    name: 'Lakshmi Devi',
    place: 'Tomato & chilli · Guntur, Andhra Pradesh',
  },
];

export default function HomePage() {
  const [movers, setMovers] = useState<MandiPrice[] | null>(null);

  useEffect(() => {
    let active = true;
    getTopMovers(5).then((rows) => {
      if (active) setMovers(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -left-32 top-64 h-72 w-72 rounded-full bg-harvest-100 blur-3xl"
        />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <Badge tone="green">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Live mandi rates · Updated daily
            </Badge>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl xl:text-6xl">
              Sell smarter.
              <br />
              Get <span className="text-brand-700">better prices.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
              KisanSetu bridges your field directly to India's markets — no middlemen eating your
              margin. List produce, track live mandi prices, act on weather alerts and claim every
              rupee of government support you deserve.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/marketplace">
                <Button size="lg" leftIcon={<ArrowRight size={18} />}>
                  Explore marketplace
                </Button>
              </Link>
              <Link to="/prices">
                <Button size="lg" variant="outline">
                  Today's mandi prices
                </Button>
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[
                ['52,000+', 'Farmers onboard'],
                ['680+', 'Mandis covered'],
                ['₹1,850 Cr', 'Trade facilitated'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl font-bold text-stone-900">{value}</dd>
                  <dd className="text-xs font-medium text-stone-500">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto hidden h-[430px] w-full max-w-md md:block">
            <Card className="absolute inset-x-0 top-4 p-6 shadow-lift">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                    Today's pick
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-stone-900">Sharbati Wheat</h3>
                  <p className="text-sm text-stone-500">Indore mandi · Grade A</p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-yellow-600 text-3xl"
                >
                  🌾
                </span>
              </div>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-brand-800">₹2,485</span>
                <span className="text-sm text-stone-500">/ quintal</span>
                <TrendPill percent={1.2} />
              </p>
              <div className="mt-4 flex h-16 items-end gap-1.5">
                {[38, 44, 41, 52, 49, 58, 54, 63, 60, 68, 65, 74].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-brand-200 to-brand-500"
                  />
                ))}
              </div>
            </Card>

            <Card className="animate-float absolute -right-4 top-0 flex items-center gap-2 px-4 py-3 shadow-lift [animation-delay:1.2s]">
              <CloudSun size={20} className="text-harvest-500" />
              <div>
                <p className="text-xs text-stone-500">Nashik</p>
                <p className="text-sm font-semibold text-stone-800">29°C · Partly sunny</p>
              </div>
            </Card>

            <Card className="animate-float absolute -left-4 bottom-10 flex items-center gap-2.5 px-4 py-3 shadow-lift [animation-delay:2.4s]">
              <CheckCircle2 size={20} className="text-brand-700" />
              <div>
                <p className="text-sm font-semibold text-stone-800">Your wheat lot sold!</p>
                <p className="text-xs text-stone-500">Azadpur buyer · 2 min ago</p>
              </div>
            </Card>

            <Card className="animate-float absolute bottom-0 right-6 flex items-center gap-2.5 px-4 py-3 shadow-lift [animation-delay:0.6s]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                <IndianRupee size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold text-stone-800">₹46,200 credited</p>
                <p className="text-xs text-stone-500">UPI settlement · instant</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Why KisanSetu"
          title="Everything a farm business needs"
          subtitle="One platform for selling, pricing, weather, schemes and expert help — built around how farmers actually work."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Link key={feature.title} to={feature.to} className="group">
              <Card className="h-full p-6 transition-all group-hover:-translate-y-0.5 group-hover:border-brand-300 group-hover:shadow-lift">
                <span className="inline-flex rounded-xl bg-brand-50 p-2.5 text-brand-700">
                  {feature.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-stone-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{feature.description}</p>
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                  Open
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white py-14">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="left"
              eyebrow="Market pulse"
              title="Biggest movers today"
              subtitle="Tap any commodity to see its full mandi-level breakdown and 30-day trend."
            />
            <Link to="/prices" className="mb-1 hidden sm:block">
              <Button variant="outline" size="sm">
                View all prices
              </Button>
            </Link>
          </div>
          <div className="no-scrollbar mt-8 flex snap-x gap-4 overflow-x-auto pb-2">
            {!movers && (
              <div className="flex w-full items-center justify-center py-10">
                <Spinner />
              </div>
            )}
            {movers?.map((m) => (
              <Link
                key={m.id}
                to="/prices"
                className="w-56 shrink-0 snap-start rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-stone-900">{m.cropName}</h3>
                  <TrendPill percent={m.changePercent} />
                </div>
                <p className="mt-3 font-display text-2xl font-bold text-stone-900">
                  ₹{m.modalPrice.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-stone-500">
                  per {m.unit} · {m.mandi}, {m.state}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="How it works"
          title="From field to payment in three steps"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <Card key={step.number} className="relative overflow-hidden p-7">
              <span className="pointer-events-none absolute -right-2 -top-6 font-display text-8xl font-bold text-brand-50">
                {step.number}
              </span>
              <h3 className="relative font-display text-xl font-semibold text-stone-900">
                {step.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-stone-600">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Farmer stories"
            title="Trusted across the countryside"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="flex flex-col p-6">
                <div className="flex gap-0.5 text-harvest-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-stone-700">
                  “{t.quote}”
                </blockquote>
                <footer className="mt-5 border-t border-stone-100 pt-4">
                  <p className="text-sm font-semibold text-stone-900">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.place}</p>
                </footer>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-4 pt-8">
        <div className="overflow-hidden rounded-3xl bg-brand-800 px-8 py-12 text-center sm:px-12">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to earn what your harvest is worth?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-100">
            Join 52,000+ farmers selling directly to verified buyers. Free forever for farmers.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register">
              <Button size="lg" variant="harvest">
                Create free account
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button
                size="lg"
                variant="outline"
                className="border-brand-500/60 bg-transparent text-white hover:border-white hover:text-white focus-visible:outline-white"
              >
                Browse produce first
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
