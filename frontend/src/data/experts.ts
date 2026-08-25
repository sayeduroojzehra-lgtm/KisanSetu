import type { AdvisoryQuestion, Expert } from '../types';

export const EXPERTS: Expert[] = [
  {
    id: 'ex-1',
    name: 'Dr. Anil Kumar',
    specialization: 'Agronomy & soil health',
    qualification: 'Ph.D. Agronomy, IARI New Delhi',
    experienceYears: 18,
    languages: ['Hindi', 'English'],
    rating: 4.8,
    consultations: 1240,
    initials: 'AK',
    available: true,
  },
  {
    id: 'ex-2',
    name: 'Dr. Meera Sharma',
    specialization: 'Plant pathology & disease control',
    qualification: 'Ph.D. Plant Pathology, PAU Ludhiana',
    experienceYears: 12,
    languages: ['Hindi', 'Punjabi', 'English'],
    rating: 4.9,
    consultations: 980,
    initials: 'MS',
    available: true,
  },
  {
    id: 'ex-3',
    name: 'Dr. Suresh Deshmukh',
    specialization: 'Horticulture — grapes, pomegranate & onion',
    qualification: 'M.Sc. Horticulture, MPKV Rahuri',
    experienceYears: 15,
    languages: ['Marathi', 'Hindi', 'English'],
    rating: 4.7,
    consultations: 760,
    initials: 'SD',
    available: true,
  },
  {
    id: 'ex-4',
    name: 'Dr. Kavitha Reddy',
    specialization: 'Cotton & pulses pest management',
    qualification: 'Ph.D. Entomology, PJTSAU Hyderabad',
    experienceYears: 11,
    languages: ['Telugu', 'Hindi', 'English'],
    rating: 4.6,
    consultations: 540,
    initials: 'KR',
    available: true,
  },
  {
    id: 'ex-5',
    name: 'Er. Harpreet Singh',
    specialization: 'Farm machinery & micro-irrigation',
    qualification: 'B.Tech Agricultural Engineering, PAU',
    experienceYears: 14,
    languages: ['Punjabi', 'Hindi'],
    rating: 4.5,
    consultations: 430,
    initials: 'HS',
    available: false,
  },
  {
    id: 'ex-6',
    name: 'Dr. Nivedita Das',
    specialization: 'Rice-based farming systems & IPM',
    qualification: 'Ph.D. Agronomy, OUAT Bhubaneswar',
    experienceYears: 10,
    languages: ['Odia', 'Hindi', 'English', 'Bengali'],
    rating: 4.8,
    consultations: 380,
    initials: 'ND',
    available: true,
  },
];

export const SEED_QUESTIONS: AdvisoryQuestion[] = [
  {
    id: 'q-1',
    question:
      'Orange-brown powdery patches have appeared on my wheat leaves near Karnal. Is this rust, and what should I spray immediately?',
    crop: 'Wheat',
    askedByName: 'Deepak Rana',
    askedAt: '2026-08-20T08:10:00.000Z',
    answer:
      'This is yellow (stripe) rust. Spray Propiconazole 25% EC @ 200 ml per acre in 200 litres of water on a clear, wind-free morning. Repeat after 15 days if patches spread. Avoid excess nitrogen now — it worsens rust.',
    answeredBy: 'Dr. Meera Sharma',
    answeredAt: '2026-08-20T12:40:00.000Z',
  },
  {
    id: 'q-2',
    question:
      'Thrips damage is curling new onion leaves in my Nashik field. Which chemical fits close-to-harvest crops?',
    crop: 'Onion',
    askedByName: 'Demo Farmer',
    askedAt: '2026-08-21T05:30:00.000Z',
    answer:
      'Use blue sticky traps @ 10 per acre plus Fipronil 5% SC @ 400 ml/acre while the crop is 20+ days from harvest. For lots within 3 weeks of harvest, prefer neem oil 1500 ppm @ 500 ml/acre to respect residue limits.',
    answeredBy: 'Dr. Kavitha Reddy',
    answeredAt: '2026-08-21T09:55:00.000Z',
  },
  {
    id: 'q-3',
    question:
      'My soil health card shows low phosphorus (11 kg/ha) and medium potassium for soybean in Ujjain. How much DAP should I apply next season?',
    crop: 'Soybean',
    askedByName: 'Mohan Verma',
    askedAt: '2026-08-18T07:00:00.000Z',
    answer:
      'Apply a basal dose of 50 kg DAP per acre at sowing along with PSB culture seed treatment. Add 25 kg SSP if you can get it locally — its sulphur benefits soybean. Re-test soil after one season.',
    answeredBy: 'Dr. Anil Kumar',
    answeredAt: '2026-08-18T11:20:00.000Z',
  },
  {
    id: 'q-4',
    question:
      'Lower leaves of my paddy crop are turning yellow from tip downwards after transplanting in Patna. Should I top-dress urea or is it a disease?',
    crop: 'Paddy (Rice)',
    askedByName: 'Ranjit Kumar',
    askedAt: '2026-08-23T04:15:00.000Z',
  },
  {
    id: 'q-5',
    question:
      'Planning drip irrigation for 4 acres of pomegranate in Solapur. What lateral spacing and emitter discharge would you recommend for black soil?',
    crop: 'Guava',
    askedByName: 'Sanjay Shinde',
    askedAt: '2026-08-22T06:45:00.000Z',
  },
  {
    id: 'q-6',
    question:
      'Is there any scheme that subsidises solar pumps in Jaipur, and how do I apply through KisanSetu?',
    crop: 'Other',
    askedByName: 'Kiran Choudhary',
    askedAt: '2026-08-19T10:05:00.000Z',
    answer:
      'Yes — PM-KUSUM Component-B gives up to 60% subsidy support on standalone solar pumps up to 7.5 HP in Rajasthan. Apply through your state renewable energy agency listed on pmkusum.mnre.gov.in; our Schemes page has the direct link and eligibility details.',
    answeredBy: 'Dr. Anil Kumar',
    answeredAt: '2026-08-19T13:35:00.000Z',
  },
];
