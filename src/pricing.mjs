// Accommodation only. All quote amounts are integer cents, before VAT unless noted.
// Convert the prior VAT-inclusive tariffs once. Keep fractions until the stay is summed.
export const petCents = 2000;
export const weeklyLimit = 125000;
const day = 86400000;
const net = euros => euros * 1000 / 11;
const regular = euros => net(euros) / 0.9; // Weekly offers already included the 10% discount.
const rates = [
  ['03-20', regular(765)],
  ['05-01', regular(840)],
  ['06-01', net(1100)],
  ['06-20', net(1200)],
  ['06-27', (net(1250) * 7 - 3 * weeklyLimit) / 4],
  ['07-01', weeklyLimit],
  ['08-29', (net(1293) * 7 - 4 * regular(1089)) / 3],
  ['09-01', regular(1089)],
  ['09-12', regular(995)],
  ['09-19', regular(950)],
  ['09-26', regular((875 * 7 - 2 * 795) / 5)],
  ['10-01', regular(795)],
];

// The end date is checkout, never an occupied night.
const unavailable = [
  ['2027-06-13', '2027-06-27'],
  ['2027-07-04', '2027-07-11'],
];

export function openingDate(year) {
  return year === 2027 ? '2027-03-20' : year + '-04-01';
}

export function isBlocked(iso) {
  return unavailable.some(([from, to]) => from <= iso && iso < to);
}

export function sundayRequired(iso) {
  return ['07', '08'].includes(iso.slice(5, 7));
}

const specials = [
  // Start, checkout, fixed nightly rates. The higher applicable rate wins, never stack premiums.
  ['2027-03-25', '2027-03-29', net(170)],
  ['2027-04-01', '2027-04-04', net(420 / 3 / 1.1)],
  ['2027-04-22', '2027-04-25', net(400 / 3)],
  ['2027-06-20', '2027-06-23', net(500 / 3)],
  ['2027-06-23', '2027-06-27', net(750 / 4)],
  ['2027-09-10', '2027-09-12', net(415 / 2 / 1.2)],
  ['2027-10-08', '2027-10-12', net(140)],
  ['2027-10-31', '2027-11-01', regular(795) / 7 * 1.10], // All Saints’ Eve
];

function nightlyBase(iso) {
  const special = specials.find(([from, to]) => from <= iso && iso < to);
  const md = iso.slice(5);
  const base = rates.findLast(([start]) => md >= start)?.[1] / 7;
  const weekday = new Date(iso).getUTCDay();
  const weekend = (weekday === 5 || weekday === 6) && (md < '06-01' || md >= '09-01');
  const rate = Math.max(special?.[2] ?? 0, weekend ? base * 1.10 : base);
  return Math.min(rate, weeklyLimit / 7);
}

// Calendar shows VAT-inclusive short-term accommodation, without occupancy charges.
export function nightlyCents(iso) {
  return Math.round(nightlyBase(iso) * 1.1);
}

function qualifies(start, end) {
  const year = start.slice(0, 4);
  return ![
    [year + '-06-01', year + '-09-01'],
    ['2027-03-25', '2027-03-29'],
    ['2027-10-08', '2027-10-12'],
  ].some(([from, to]) => start < to && end > from);
}

export function priceStay(start, end, adults = 0, pets = 0) {
  const first = Date.parse(start), last = Date.parse(end);
  const nights = (last - first) / day;
  const year = new Date(first).getUTCFullYear();
  if (!Number.isInteger(nights) || start < openingDate(year) || end > year + '-11-01' ||
      new Date(first).toISOString().slice(0,10) !== start || new Date(last).toISOString().slice(0,10) !== end) {
    return { error: 'closedDate' };
  }
  if (nights < 2) return { error: 'minStay' };
  if (unavailable.some(([from, to]) => start < to && end > from)) {
    return { error: 'unavailableStay' };
  }
  // This includes weeks straddling June/July and August/September.
  const summer = start < year + '-09-01' && end > year + '-07-01';
  if (summer && (new Date(first).getUTCDay() !== 0 || new Date(last).getUTCDay() !== 0)) {
    return { error: 'sundayOnly' };
  }
  let raw = 0;
  for (let t = first; t < last; t += day) {
    raw += nightlyBase(new Date(t).toISOString().slice(0, 10));
  }
  const discountPercent = nights >= 5 && qualifies(start, end) ? 10 : 0;
  // Choose the closest pre-discount cent that also preserves the advertised
  // discounted weekly price. All displayed lines then sum to the cent.
  const offer = Math.round(raw * (100 - discountPercent) / 100);
  const stay = discountPercent ? Math.round(offer * 100 / (100 - discountPercent)) : offer;
  const discount = stay - offer;
  const lodging = stay - discount;
  const petTotal = pets * petCents;
  // IEET accrues at check-in. Standard stays without hotel services, no prepaid tax.
  const taxedNights = Math.min(nights, 7);
  const touristTaxCents = start < '2027-04-01' ? 175 : 250;
  const tax = adults * taxedNights * touristTaxCents;
  const subtotal = lodging + petTotal + tax;
  const vatPercent = nights <= 30 ? 10 : 0;
  const vat = Math.round(subtotal * vatPercent / 100);
  const total = subtotal + vat;
  return { nights, stay, discountPercent, discount, lodging,
    petTotal, taxedNights, touristTaxCents, tax, subtotal, vatPercent, vat, total };
}
