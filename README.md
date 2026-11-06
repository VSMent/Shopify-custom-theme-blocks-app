# Custom theme blocks app

Shopify app that ships **theme app extension** blocks for product pages. Blocks read `custom.*` product metafields and hide empty values.

## Extensions

- `extensions/pdp-metafields` — PDP app blocks (short description, technical data, mix ratio, instructions, documents)
- `extensions/app-home` — thin Admin home with install / theme-editor guidance

## Local development

```shell
shopify app dev
```

Then in the theme editor, add the app blocks to a product template. QA with one product that has a full metafield set and one with sparse fields (empty-state checks).

## Notes

- Do not invent metafield keys; only display existing `custom.*` values.
- Local scratch under `_/` is gitignored.
