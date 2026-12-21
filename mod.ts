/**
 * Price-per-kilo (kilohinta) calculations for comparing grocery offers
 * of different pack sizes. Live calculator:
 * https://kahvitarjous.com/kahvin-kilohinta/
 *
 * @module
 */

/** A grocery offer: shelf price in EUR and pack weight in grams. */
export interface Offer {
  name: string;
  price: number;
  grams: number;
}

/** An offer annotated with its price per kilogram. */
export interface RankedOffer extends Offer {
  pricePerKilo: number;
}

/**
 * EUR per kilogram for a pack priced `price` with weight `grams`,
 * rounded to 2 decimals. Example: pricePerKilo(6, 500) === 12.
 */
export function pricePerKilo(price: number, grams: number): number {
  if (price < 0) throw new RangeError("Price must not be negative.");
  if (grams <= 0) throw new RangeError("Weight in grams must be positive.");
  return Math.round((price / (grams / 1000)) * 100) / 100;
}

/** Rank offers cheapest per kilo first. */
export function rankOffers(offers: Offer[]): RankedOffer[] {
  return offers
    .map((offer) => ({ ...offer, pricePerKilo: pricePerKilo(offer.price, offer.grams) }))
    .sort((a, b) => a.pricePerKilo - b.pricePerKilo);
}

/** How much cheaper per kilo offer `a` is than offer `b` (EUR/kg). */
export function savingsPerKilo(a: Offer, b: Offer): number {
  return Math.round(
    (pricePerKilo(b.price, b.grams) - pricePerKilo(a.price, a.grams)) * 100,
  ) / 100;
}
