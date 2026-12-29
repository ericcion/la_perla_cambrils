// Direct bookings. Net accommodation targets in euros for seven nights,
// including cleaning and VAT but excluding tourist tax and pets.
// In split weeks allocate the balance to the nights in the earlier month.
const rates = [
  ['04-01', 765],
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

function rate(iso) {
  const md = iso.slice(5);
  const weekly = rates.findLast(([start]) => md >= start)[1];
  const eligible = md < '06-01' || md >= '09-01';
  const long = weekly * 100 / 7;
  return { base: eligible ? long / 0.9 : long, long, eligible };
}

export function nightlyCents(iso) {
  return Math.round(rate(iso).base);
}

export function priceStay(start, end, adults, pets) {
  const first = Date.parse(start), last = Date.parse(end);
  const nights = (last - first) / day;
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
    base += r.base;
    net += nights >= 5 ? r.long : r.base;
    if (nights >= 5 && r.eligible) discountedNights++;
  }
  const stay = Math.round(base);
  const discount = stay - Math.round(net);
  const surchargePercent = nights === 2 ? 20 : nights === 3 ? 10 : 0;
  const surcharge = Math.round(base * surchargePercent / 100);
  const petTotal = pets * petCents;
  const taxedNights = Math.min(nights, 7);
  const tax = adults * taxedNights * touristTaxCents;
  const total = stay + surcharge - discount + petTotal + tax;
  return { nights, stay, discountedNights, discount, surchargePercent, surcharge,
    petTotal, taxedNights, tax, total };
}
