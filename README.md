# ChemCalc India

Free, open-source calculator for **waterproofing, coating and primer quantities** — built for contractors, applicators, dealers and site engineers in India.

Enter the area (sq ft or sq m) and the coverage from your product's Technical Data Sheet (TDS). ChemCalc tells you how many litres or kg you need, how many buckets to buy, and the material cost.

**Live demo:** https://himanshubt44-beep.github.io/chemcalc-india/

## Why

On Indian sites, material quantities are often guessed. Under-ordering stops work; over-ordering wastes money. Most manufacturers publish coverage only in m², while sites measure in sq ft. ChemCalc does the conversion and the arithmetic in one place, with no sign-up and no tracking.

## Features

- sq ft and sq m input
- Coverage per coat, number of coats and wastage %
- Litres or kg
- Packs / buckets to buy (rounded up) and cost in ₹
- Typical presets for common product types (acrylic roof coating, PU membrane, cementitious 2K, crystalline, epoxy primer, anti-rust primer)
- Zero dependencies — one small JavaScript file that works in the browser and in Node.js

## Formula

~~~
area_m2        = area_sqft / 10.7639
net_quantity   = area_m2 × coats / coverage_per_coat
total_quantity = net_quantity × (1 + wastage% / 100)
packs          = ceil(total_quantity / pack_size)
cost           = packs × pack_price
~~~

## Use it in your own project

Browser:

~~~html
<script src="chemcalc.js"></script>
<script>
  var r = ChemCalc.calculate({ area: 1000, areaUnit: 'sqft', coveragePerCoat: 2, coats: 2, wastagePct: 10, packSize: 20, packPrice: 3500 });
  console.log(r.totalQuantity, r.packs, r.cost);
</script>
~~~

Node.js:

~~~js
const ChemCalc = require('./chemcalc.js');
const r = ChemCalc.calculate({ area: 100, areaUnit: 'sqm', coveragePerCoat: 1, coats: 2 });
~~~

## Presets are typical values only

Coverage depends on the product, surface porosity, roughness and film thickness. Preset numbers are starting points, **not specifications**. Always use the coverage printed on your product's TDS.

| Preset | Coverage per coat | Coats |
|---|---|---|
| Acrylic elastomeric roof coating | 2.0 m²/L | 2 |
| Polyurethane (PU) liquid membrane | 1.33 m²/kg | 2 |
| Cementitious 2-component waterproofing | 1.0 m²/kg | 2 |
| Crystalline waterproofing slurry | 1.25 m²/kg | 2 |
| Epoxy primer | 7.0 m²/L | 1 |
| Anti-rust primer for steel | 8.0 m²/L | 1 |

## Run the tests

~~~
npm test
~~~

## Roadmap

- Hindi interface
- Multiple areas in one estimate (roof + walls + sunken slab)
- Coverage from film thickness (DFT) and volume solids
- Printable / WhatsApp-shareable estimate

## Contributing

Corrections to presets, new product types, translations and bug reports are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 Himanshu Chaudhary
