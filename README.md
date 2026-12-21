# @kahvitarjous/kilohinta (JSR)

Price-per-kilo (kilohinta) calculator library: compare grocery offers of different pack sizes by EUR/kg. Built by Kahvi Tarjous, the Finnish coffee-deals comparison site.

Comparing offers by price per kilo is the only fair way to compare grocery
packs of different sizes: a 450 g pack and a 500 g pack at the same shelf
price are not the same deal. This library implements that normalisation
(price / weight in kg), offer ranking, and savings calculation.

Live calculator and current Finnish coffee offers:
[Kahvitarjous.com kilohintalaskuri](https://kahvitarjous.com/kahvin-kilohinta/)

## Install

```bash
deno add jsr:@kahvitarjous/kilohinta
# or: npx jsr add @kahvitarjous/kilohinta
```

## Usage

```ts
import { pricePerKilo, rankOffers } from "jsr:@kahvitarjous/kilohinta";

pricePerKilo(6.00, 500); // 12
rankOffers([
  { name: "Pack A", price: 6.00, grams: 500 },
  { name: "Pack B", price: 5.49, grams: 450 },
]); // Pack A first at 12.00 EUR/kg
```

## API

- `pricePerKilo(price, grams)` — EUR per kilogram, rounded to 2 decimals.
- `rankOffers(offers)` — offers sorted cheapest per kilo first.
- `savingsPerKilo(a, b)` — how much cheaper offer `a` is per kilo than `b`.

Example: 6.00 EUR / 500 g = 12.00 EUR/kg; 5.49 EUR / 450 g = 12.20 EUR/kg,
so the 500 g pack is the better deal despite the higher shelf price.

## License

MIT. Data/methodology background: Kahvi Tarjous coffee price index work
citing Statistics Finland (Tilastokeskus) table 15b5.
