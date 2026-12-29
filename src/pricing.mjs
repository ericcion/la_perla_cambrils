// Direct bookings. Net accommodation targets in euros for seven nights,
// including cleaning and VAT but excluding tourist tax and pets.
// In split weeks allocate the balance to the nights in the earlier month.
const rates = [
  ['03-20', 765],
  ['05-01', 840],
  ['06-01', 1100],
  ['06-20', 1200],
  ['06-27', (1250 * 7 - 3 * 1375) / 4],
  ['07-01', 1375],
  ['08-01', 1565],
  ['08-22', 1450],
  ['08-29', (1293 * 7 - 4 * 1089) / 3],
  ['09-01', 1089],
  ['09-12', 995],
  ['09-19', 950],
  ['09-26', (875 * 7 - 2 * 795) / 5],
  ['10-01', 795],
];

export const petCents = 2000, touristTaxCents = 250;
const day = 86400000;

// All intervals below include the first night and exclude the checkout date.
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

// Rates use unrounded cents until the final sum. Short-stay adjustments
// apply once, so the two- and three-night offers use the same pricing logic.
const specials = [
  // Start, checkout, base cents per night, long-stay discount, minimum nights.
  ['2027-03-25', '2027-03-29', 17000, false, 4],
  ['2027-04-01', '2027-04-04', 42000 / 3 / 1.1, true, 2],
  ['2027-04-22', '2027-04-25', 40000 / 3, true, 2],
  ['2027-06-20', '2027-06-23', 50000 / 3, false, 2],
  ['2027-06-23', '2027-06-27', 18750, false, 4],
  ['2027-09-10', '2027-09-12', 41500 / 2 / 1.2, true, 2],
  ['2027-10-08', '2027-10-12', 14000, false, 3],
];

function rate(iso) {
  const special = specials.find(([from, to]) => from <= iso && iso < to);
  if (special) {
    const [, , base, eligible, minimum] = special;
    return { base, long: eligible ? base * 0.9 : base, eligible, minimum };
  }
  const md = iso.slice(5);
  const weekly = rates.findLast(([start]) => md >= start)[1];
  const eligible = md < '06-01' || md >= '09-01';
  const long = weekly * 100 / 7;
  return { base: eligible ? long / 0.9 : long, long, eligible, minimum: 2 };
}

export function nightlyCents(iso) {
  return Math.round(rate(iso).base);
}

export function priceStay(start, end, adults, pets) {
  const first = Date.parse(start), last = Date.parse(end);
  const nights = (last - first) / day;
  const year = new Date(first).getUTCFullYear();
  if (!Number.isInteger(nights) || start < openingDate(year) || end > year + '-11-01') {
    return { error: 'closedDate' };
  }
  if (unavailable.some(([from, to]) => start < to && end > from)) {
    return { error: 'unavailableStay' };
  }
  const arrival = new Date(first);
  const month = arrival.getUTCMonth() + 1;
  const summer = month === 7 || month === 8;
  // September arrivals are flexible, including full weeks ending in October.
  const fullWeeks = nights % 7 === 0 && month !== 9;
  if (nights < 2) return { error: 'minStay' };
  if ((summer || fullWeeks) &&
      (arrival.getUTCDay() !== 0 || new Date(last).getUTCDay() !== 0)) {
    return { error: summer ? 'sundayOnly' : 'weeklyOnly' };
  }
  // Round the whole stay once, so displayed nightly rounding does not
  // introduce penny differences in weekly and multi-week totals.
  let base = 0, net = 0, discountedNights = 0;
  for (let t = first; t < last; t += day) {
    const r = rate(new Date(t).toISOString().slice(0, 10));
    if (nights < r.minimum) return { error: r.minimum === 4 ? 'fourMinimum' : 'threeMinimum' };
    base += r.base;
    net += nights >= 5 ? r.long : r.base;
    if (nights >= 5 && r.eligible) discountedNights++;
  }
  const stay = Math.round(base);
  const discount = stay - Math.round(net);
  const surchargePercent = nights === 2 ? 20 : nights === 3 ? 10 : 0;
  const surcharge = Math.round(base * (100 + surchargePercent) / 100) - stay;
  const petTotal = pets * petCents;
  const taxedNights = Math.min(nights, 7);
  const tax = adults * taxedNights * touristTaxCents;
  const total = stay + surcharge - discount + petTotal + tax;
  return { nights, stay, discountedNights, discount, surchargePercent, surcharge,
    petTotal, taxedNights, tax, total };
}
