# PDP metafield theme app extension

App blocks for product pages that display `custom.*` product metafields. Empty values are not rendered.

| Block file | Data |
|---|---|
| `short-description` | `custom.short_description` |
| `technical-data` | Spec keys (shore hardness, pour time, …) |
| `mix-ratio` | `mix_ratio_by_weight`, `mix_ratio_by_volume` |
| `instructions` | `notes`, `cure_inhibition` |
| `documents` | `technical_bulletin`, `safety_datasheet_part_a/b` |
| `sku` | Variant SKU only (pair with theme Price block; no metafield) |
| `calculator` | Wireframe: full-width button + empty modal (`data-pdp-calculator-root`) |

## Product template placement

1. Run `shopify app dev` (or deploy) so blocks appear under **Apps** in the theme editor.
2. Customize → product template → **Product information**.
3. Suggested order after the native Description block: Short description → Technical data → Mix ratio → Instructions → Documents → Calculator.
4. If the theme has an empty SDS / calculator placeholder accordion, disable it once Documents / Calculator are added.
