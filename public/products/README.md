# /public/products

Local product images. The data layer references `/products/<slug>.jpg` for
every product (see `lib/data/mock/products.ts`); drop the matching files here
and they'll be served as-is.

Real Rituals product photography lands later. Until then, pull license-clear
shots from **Unsplash** (free for commercial use, no attribution required) and
save them with the exact filename the data expects.

## Required filenames

| slug | search hint (Unsplash) |
|---|---|
| `df54-single-dose-grinder-red-titanium.jpg` | `coffee grinder single dose` |
| `df54-single-dose-grinder-red-titanium-2.jpg` | (top view) `coffee grinder hopper` |
| `df64-dosing-cup-black-58mm.jpg` | `espresso dosing cup` |
| `ikape-espresso-paper-filter.jpg` | `coffee filter paper` |
| `comandante-c40-electric-power-module.jpg` | `comandante grinder` |
| `ssp-burr-98mm-set.jpg` | `coffee burr set` |
| `ssp-burr-83mm-red-speed-coating.jpg` | `flat burr coffee` |
| `ssp-multipurpose-83mm-burr.jpg` | `coffee burr 83mm` |
| `ikape-retractable-wdt-tool.jpg` | `wdt tool espresso` |
| `almkopi-2s-gen-ii-manual-lever-espresso.jpg` | `lever espresso machine` |
| `timemore-electric-power-module.jpg` | `timemore grinder` |
| `april-glass-brewer.jpg` | `pour over glass dripper` |
| `hario-switch-dripper-02.jpg` | `hario switch dripper` |
| `terraform-la-esmeralda-pink-bourbon.jpg` | `specialty coffee bag` |
| `grand-cru-ethiopia-elto-sidama-74158.jpg` | `coffee bean bag ethiopia` |

## Image strategy (SCHEMA §6)

- Local files only — never hotlink CDN URLs.
- Recommended size: ~1200×1200, JPG, < 300KB after compression.
- Real photography (warm-dark Rituals look) replaces these later. The data
  layer image paths never change.
