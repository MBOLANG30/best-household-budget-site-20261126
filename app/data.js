// RumahAnggaran data — November 2026, the Hartono household (Jakarta).
// Every figure below is the site's own demo data for one fictional family:
// Dedi and Maya Hartono and their two children, Nadia (9) and Bimo (6).
// Categories carry the month's planned budget; transactions are the real
// spending the pages add up, so every total on screen is derived, never
// typed twice. Amounts are Indonesian rupiah (IDR).

export const household = {
  name: 'The Hartono Household',
  city: 'Jakarta',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  // The site shows November as it stands on the 26th — four days left.
  asOfDay: 26,
  monthDays: 30,
  members: ['Dedi Hartono', 'Maya Hartono', 'Nadia (9)', 'Bimo (6)'],
  note: 'One salary, one freelance income, one shared pot. Every rupiah is assigned a job before the month starts.',
};

export const income = [
  { source: 'Dedi — salary, PT Nusantara Logistics', amount: 12500000, day: 1 },
  { source: 'Maya — freelance design (3 clients)', amount: 4200000, day: 15 },
  { source: 'Bank interest — BCA savings', amount: 350000, day: 28 },
];

// Planned budget per category for November 2026. The ten budgets add up to
// exactly the month's income: 17,050,000.
export const categories = [
  { id: 'housing', name: 'Housing', budget: 4500000, icon: '⌂', blurb: 'Rent and the flat itself.' },
  { id: 'groceries', name: 'Groceries', budget: 3200000, icon: '◉', blurb: 'Weekly shops and the fresh market.' },
  { id: 'transport', name: 'Transport', budget: 1800000, icon: '➜', blurb: 'Petrol, rides and transit top-ups.' },
  { id: 'utilities', name: 'Utilities', budget: 1150000, icon: '⚡', blurb: 'Electricity, internet, water, phones.' },
  { id: 'eating-out', name: 'Eating out', budget: 900000, icon: '🍜', blurb: 'Warungs, cafes and family dinners.' },
  { id: 'kids', name: 'Kids & school', budget: 1600000, icon: '✎', blurb: 'School fees, classes and kit.' },
  { id: 'health', name: 'Health', budget: 700000, icon: '+', blurb: 'Pharmacy, dentist and check-ups.' },
  { id: 'fun', name: 'Fun & leisure', budget: 800000, icon: '★', blurb: 'Streaming, cinema and family nights.' },
  { id: 'savings', name: 'Savings', budget: 2000000, icon: '⬢', blurb: 'Straight to the emergency fund.' },
  { id: 'misc', name: 'Everything else', budget: 400000, icon: '…', blurb: 'The small stuff that still counts.' },
];

// November 2026 transactions, oldest first. ids are stable so the app can
// remember which ones the household deleted on their own copy.
export const transactions = [
  { id: 't01', date: '2026-11-01', desc: 'Monthly rent — Pondok Kelapa flat', cat: 'housing', amount: 4500000 },
  { id: 't02', date: '2026-11-01', desc: 'School fees — Nadia & Bimo', cat: 'kids', amount: 1200000 },
  { id: 't03', date: '2026-11-02', desc: 'Super Indo — weekly shop', cat: 'groceries', amount: 486500 },
  { id: 't04', date: '2026-11-02', desc: 'Warteg lunch near the office', cat: 'eating-out', amount: 45000 },
  { id: 't05', date: '2026-11-03', desc: 'Transfer to emergency fund', cat: 'savings', amount: 2000000 },
  { id: 't06', date: '2026-11-03', desc: 'Gojek rides — school run & errands', cat: 'transport', amount: 86000 },
  { id: 't07', date: '2026-11-04', desc: 'Pertamina — petrol, full tank', cat: 'transport', amount: 350000 },
  { id: 't08', date: '2026-11-05', desc: 'Pasar Kelapa Gading — fresh market', cat: 'groceries', amount: 312000 },
  { id: 't09', date: '2026-11-05', desc: 'Apotek Kimia Farma — vitamins', cat: 'health', amount: 128000 },
  { id: 't10', date: '2026-11-06', desc: 'PLN — electricity bill', cat: 'utilities', amount: 486200 },
  { id: 't11', date: '2026-11-07', desc: 'Netflix & Spotify — monthly', cat: 'fun', amount: 198000 },
  { id: 't12', date: '2026-11-07', desc: 'Gojek rides — weekend', cat: 'transport', amount: 124500 },
  { id: 't13', date: '2026-11-08', desc: 'Super Indo — weekly shop', cat: 'groceries', amount: 512750 },
  { id: 't14', date: '2026-11-08', desc: 'Pizza Hut — family dinner', cat: 'eating-out', amount: 312000 },
  { id: 't15', date: '2026-11-09', desc: 'IndiHome — internet bill', cat: 'utilities', amount: 349000 },
  { id: 't16', date: '2026-11-10', desc: 'TransJakarta & KRL — card top-up', cat: 'transport', amount: 150000 },
  { id: 't17', date: '2026-11-10', desc: 'Nadia — ballet class, November', cat: 'kids', amount: 180000 },
  { id: 't18', date: '2026-11-11', desc: 'Hardware store — tap washer & glue', cat: 'misc', amount: 64000 },
  { id: 't19', date: '2026-11-12', desc: 'Sayurbox — vegetable delivery', cat: 'groceries', amount: 268400 },
  { id: 't20', date: '2026-11-12', desc: 'Dentist check-up — Nadia', cat: 'health', amount: 350000 },
  { id: 't21', date: '2026-11-13', desc: 'Pertamina — petrol, full tank', cat: 'transport', amount: 350000 },
  { id: 't22', date: '2026-11-14', desc: 'PAM Jaya — water bill', cat: 'utilities', amount: 128500 },
  { id: 't23', date: '2026-11-14', desc: 'Kopi Kenangan & snacks', cat: 'eating-out', amount: 86000 },
  { id: 't24', date: '2026-11-15', desc: 'Super Indo — weekly shop', cat: 'groceries', amount: 498200 },
  { id: 't25', date: '2026-11-15', desc: 'Cinema — family of four', cat: 'fun', amount: 240000 },
  { id: 't26', date: '2026-11-16', desc: 'Sate Taichan — dinner out', cat: 'eating-out', amount: 178500 },
  { id: 't27', date: '2026-11-17', desc: 'Gojek rides — school run & errands', cat: 'transport', amount: 98000 },
  { id: 't28', date: '2026-11-18', desc: 'Bimo — football boots', cat: 'kids', amount: 145000 },
  { id: 't29', date: '2026-11-19', desc: 'Pasar Kelapa Gading — fresh market', cat: 'groceries', amount: 289300 },
  { id: 't30', date: '2026-11-19', desc: 'Birthday gift for the neighbours', cat: 'misc', amount: 150000 },
  { id: 't31', date: '2026-11-20', desc: 'Mobile top-up — both phones', cat: 'utilities', amount: 100000 },
  { id: 't32', date: '2026-11-21', desc: 'Pertamina — petrol, full tank', cat: 'transport', amount: 350000 },
  { id: 't33', date: '2026-11-21', desc: 'Board game — family night', cat: 'fun', amount: 285000 },
  { id: 't34', date: '2026-11-22', desc: 'Super Indo — weekly shop', cat: 'groceries', amount: 521600 },
  { id: 't35', date: '2026-11-22', desc: "McDonald's — kids' treat", cat: 'eating-out', amount: 142000 },
  { id: 't36', date: '2026-11-23', desc: 'Pharmacy — cold medicine', cat: 'health', amount: 86500 },
  { id: 't37', date: '2026-11-24', desc: 'Gojek rides — school run & errands', cat: 'transport', amount: 112000 },
  { id: 't38', date: '2026-11-25', desc: 'Sayurbox — vegetable delivery', cat: 'groceries', amount: 244900 },
  { id: 't39', date: '2026-11-25', desc: 'Bakso lunch', cat: 'eating-out', amount: 68000 },
  { id: 't40', date: '2026-11-26', desc: 'Laundry service', cat: 'misc', amount: 85000 },
];

// Recurring bills. November's are paid and match a transaction above;
// December's are still to come, which is what the dashboard counts down to.
export const bills = [
  { id: 'b01', name: 'Rent — Pondok Kelapa flat', amount: 4500000, due: '2026-11-01', paid: true, tx: 't01' },
  { id: 'b02', name: 'School fees — Nadia & Bimo', amount: 1200000, due: '2026-11-01', paid: true, tx: 't02' },
  { id: 'b03', name: 'PLN electricity', amount: 486200, due: '2026-11-06', paid: true, tx: 't10' },
  { id: 'b04', name: 'IndiHome internet', amount: 349000, due: '2026-11-09', paid: true, tx: 't15' },
  { id: 'b05', name: 'PAM Jaya water', amount: 128500, due: '2026-11-14', paid: true, tx: 't22' },
  { id: 'b06', name: 'Rent — Pondok Kelapa flat', amount: 4500000, due: '2026-12-01', paid: false, tx: null },
  { id: 'b07', name: 'School fees — Nadia & Bimo', amount: 1200000, due: '2026-12-01', paid: false, tx: null },
  { id: 'b08', name: 'BPJS Kesehatan — family', amount: 350000, due: '2026-12-01', paid: false, tx: null },
  { id: 'b09', name: 'PLN electricity — December estimate', amount: 490000, due: '2026-12-06', paid: false, tx: null },
];

// Savings goals. "saved" is what is already in the pot.
export const goals = [
  { id: 'g1', name: 'Emergency fund', target: 30000000, saved: 18750000, note: 'Six months of essentials, for the month nobody plans.' },
  { id: 'g2', name: 'Bandung holiday', target: 6000000, saved: 4150000, note: 'Three nights in Lembang with the kids, in the school holidays.' },
  { id: 'g3', name: 'New motorbike', target: 15000000, saved: 2300000, note: 'Replace the 2016 Vario before it costs more than it is worth.' },
];

// June–November 2026: income, spending and the unspent remainder.
// The remainder is money left over, not the savings transfer: November's
// Rp 2,000,000 savings envelope is already counted inside "spent".
export const history = [
  { month: 'Jun', income: 16400000, spent: 15980000 },
  { month: 'Jul', income: 16750000, spent: 16120000 },
  { month: 'Aug', income: 17050000, spent: 15640000 },
  { month: 'Sep', income: 16900000, spent: 16310000 },
  { month: 'Oct', income: 17200000, spent: 16050000 },
  { month: 'Nov', income: 17050000, spent: 16260850 },
];

// The 50/30/20 rule, as the calculator explains it.
export const rule503020 = {
  needs: 0.5,
  wants: 0.3,
  savings: 0.2,
  needsCats: ['housing', 'groceries', 'transport', 'utilities', 'kids', 'health'],
  wantsCats: ['eating-out', 'fun', 'misc'],
  savingsCats: ['savings'],
};
