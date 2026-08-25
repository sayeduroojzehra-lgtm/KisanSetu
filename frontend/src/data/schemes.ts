import type { Scheme, SchemeCategory } from '../types';

export const SCHEME_CATEGORIES: { value: SchemeCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All schemes' },
  { value: 'subsidy', label: 'Subsidy & Support' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'credit', label: 'Credit & Loans' },
  { value: 'equipment', label: 'Equipment & Energy' },
  { value: 'training', label: 'Training & Organic' },
  { value: 'market', label: 'Market Access' },
];

export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Samman Nidhi',
    titleHi: 'प्रधानमंत्री किसान सम्मान निधि',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'subsidy',
    description:
      'Direct income support of ₹6,000 per year to all landholding farmer families, paid in three equal installments straight to the bank account.',
    benefits: [
      '₹6,000 per year in three DBT installments of ₹2,000',
      'No middlemen — money goes directly to the Aadhaar-linked account',
      'Available to every landholding farmer family in the country',
      'Special provisions for North-East and Himalayan states',
    ],
    eligibility: [
      'All landholding farmer families with cultivable land',
      'Aadhaar-linked bank account is mandatory',
      'Institutional landholders and income-tax payers are excluded',
    ],
    applyUrl: 'https://pmkisan.gov.in',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    titleHi: 'प्रधानमंत्री फसल बीमा योजना',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'insurance',
    description:
      'Comprehensive crop insurance against natural calamities, pests and diseases at highly subsidised premiums, with claims settled digitally.',
    benefits: [
      'Premium only 2% for kharif, 1.5% for rabi and 5% for commercial/horticulture crops',
      'Balance premium is paid by the government',
      'Sum insured based on full threshold yield of the notified area',
      'Coverage from sowing to post-harvest; claims via direct bank transfer',
    ],
    eligibility: [
      'Farmers growing notified crops in notified areas',
      'Sharecroppers and tenant farmers with a valid agreement',
      'Loanee farmers are enrolled automatically unless they opt out',
    ],
    applyUrl: 'https://pmfby.gov.in',
    note: 'Enrollment closes on seasonal cut-off dates announced by each state.',
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC)',
    titleHi: 'किसान क्रेडिट कार्ड',
    ministry: 'Department of Financial Services · NABARD',
    category: 'credit',
    description:
      'Flexible short-term credit for cultivation and allied activities at an effective 4% interest rate for prompt repayers, with a simple one-time documentation process.',
    benefits: [
      'Crop loans up to ₹3 lakh at an effective 4% interest (7% base + 3% prompt-repayment incentive)',
      'Withdraw cash as needed through the card, pay interest only on the amount used',
      'Covers post-harvest expenses, dairy, fishery and other allied activities',
      'Simple annual renewal with no repeated paperwork',
    ],
    eligibility: [
      'Farmers, tenant farmers, oral lessees and sharecroppers',
      'Self Help Groups and Joint Liability Groups of farmers',
      'Applicants aged 18–75 years with a valid KYC',
    ],
    applyUrl: 'https://www.myscheme.gov.in/schemes/kcc',
  },
  {
    id: 'e-nam',
    title: 'e-NAM National Agriculture Market',
    titleHi: 'ई-नाम राष्ट्रीय कृषि बाज़ार',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'market',
    description:
      'Pan-India electronic trading portal that networks APMC mandis, letting farmers sell produce online to buyers anywhere with transparent price discovery.',
    benefits: [
      'Access to 1,389+ integrated mandis across India',
      'Transparent online auction with real-time price discovery',
      'Same-day online payment directly to your bank account',
      'Quality assaying at mandi gate before bidding',
    ],
    eligibility: [
      'Any farmer can register free with a bank-linked account',
      'Mobile number and basic KYC required',
      'Produce must be brought to a participating e-NAM mandi',
    ],
    applyUrl: 'https://enam.gov.in',
  },
  {
    id: 'shc',
    title: 'Soil Health Card Scheme',
    titleHi: 'मृदा स्वास्थ्य कार्ड योजना',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'subsidy',
    description:
      'Free soil testing delivered as a report card every two years, with crop-wise nutrient recommendations that cut fertiliser waste and improve yields.',
    benefits: [
      'Free laboratory testing of 12 soil parameters',
      'Fertiliser recommendations tailored to your soil and crop',
      'Reported savings of up to 8–10% on fertiliser costs',
      'Testing repeated every 2 years to track improvement',
    ],
    eligibility: [
      'Open to all farmers',
      'Soil samples collected through village-level soil health labs',
      'Registration on the state agriculture portal or via Krishi Vigyan Kendra',
    ],
    applyUrl: 'https://soilhealth.dac.gov.in',
  },
  {
    id: 'pm-kusum',
    title: 'PM-KUSUM Solar Pump Scheme',
    titleHi: 'पीएम-कुसुम सौर पंप योजना',
    ministry: 'Ministry of New & Renewable Energy',
    category: 'equipment',
    description:
      'Solarisation of agriculture pumps so farmers get reliable daytime irrigation and can even sell surplus solar power back to the grid.',
    benefits: [
      'Up to 60% subsidy support (30% central + 30% state) on standalone solar pumps up to 7.5 HP',
      'Sell extra electricity to DISCOMs at notified feed-in tariffs',
      'Freedom from diesel costs and erratic power supply',
      'Priority to water-stressed and off-grid areas',
    ],
    eligibility: [
      'Individual farmers, FPOs, panchayats and cooperatives',
      'Feasibility clearance by the state implementing agency',
      'Water source must be suitable for pump installation',
    ],
    applyUrl: 'https://pmkusum.mnre.gov.in',
  },
  {
    id: 'smam',
    title: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    titleHi: 'कृषि यंत्रीकरण मिशन',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'equipment',
    description:
      'Subsidies on tractors, implements, drones and custom hiring centres so small farmers can access modern machinery without buying it outright.',
    benefits: [
      '40–50% subsidy on agricultural machinery and implements',
      'Higher assistance (50%) for SC/ST, women, small and marginal farmers',
      'Support for Custom Hiring Centres so machinery can be rented cheaply',
      'Special incentives for Kisan drones used in spraying and crop assessment',
    ],
    eligibility: [
      'Individual farmers, FPOs, cooperatives and CHCs',
      'Application through the Direct Benefit Transfer (DBT) portal',
      'Quotations and land/KYC documents required for higher-value machines',
    ],
    applyUrl: 'https://agrimachinery.nic.in',
  },
  {
    id: 'pkvy',
    title: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    titleHi: 'परम्परागत कृषि विकास योजना',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'training',
    description:
      'Cluster-based support for chemical-free organic farming, including input cost assistance and free third-party certification under PGS-India.',
    benefits: [
      'Assistance of ₹50,000 per hectare over 3 years for organic conversion',
      '₹31,000 of this goes directly to the farmer for organic inputs',
      'Free Participatory Guarantee System (PGS) certification',
      'Marketing support for certified organic produce',
    ],
    eligibility: [
      'Farmers organised into clusters of about 20 hectares',
      'Willingness to adopt organic practices for at least 3 years',
      'Preference to hilly and North-Eastern regions',
    ],
    applyUrl: 'https://pgsindia-ncof.gov.in',
  },
  {
    id: 'aif',
    title: 'Agriculture Infrastructure Fund (AIF)',
    titleHi: 'कृषि अवसंरचना कोष',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'credit',
    description:
      'A ₹1 lakh crore financing facility for post-harvest infrastructure — warehouses, cold chains, sorting and grading units — with interest subvention and credit guarantee.',
    benefits: [
      'Loans with 3% interest subvention on amounts up to ₹2 crore',
      'Credit guarantee cover under CGTMSE / NABSANBLH',
      'Tenure up to 7 years with moratorium options',
      'One project per beneficiary; FPOs, PACS and agri-startups eligible',
    ],
    eligibility: [
      'Farmers, FPOs, PACS, marketing cooperative societies',
      'Agri-entrepreneurs, startups and central/state agencies',
      'Project must relate to post-harvest management infrastructure',
    ],
    applyUrl: 'https://agriinfra.dac.gov.in',
  },
];

export function countByCategory(category: SchemeCategory | 'all'): number {
  if (category === 'all') return SCHEMES.length;
  return SCHEMES.filter((s) => s.category === category).length;
}
