const API_KEY = 'b90fafedbba2b46ba3736386b56d75c8';

function addBlockHref(handle) {
  return `shopify:admin/themes/current/editor?template=product&addAppBlockId=${API_KEY}/${handle}&target=mainSection`;
}

const BLOCKS = [
  {
    handle: 'short-description',
    title: 'Short description',
    detail: 'Product overview from product metafields',
  },
  {
    handle: 'technical-data',
    title: 'Technical data',
    detail: 'Hardness, pour time, viscosity, and related specs',
  },
  {
    handle: 'mix-ratio',
    title: 'Mix ratio',
    detail: 'By weight and by volume',
  },
  {
    handle: 'instructions',
    title: 'Instructions',
    detail: 'Notes and cure inhibition guidance',
  },
  {
    handle: 'documents',
    title: 'Documents',
    detail: 'Technical bulletin and SDS download buttons',
  },
  {
    handle: 'sku',
    title: 'SKU',
    detail: 'Shows next to the theme price on the product page',
  },
  {
    handle: 'calculator',
    title: 'Calculator',
    detail: 'Opens a material calculator modal (coming soon)',
  },
];

export default function HomePage() {
  return (
    <s-page heading="Product page blocks">
      <s-banner heading="Ready to use" tone="info">
        Use Add to open the theme editor with that block ready to place on the
        product template. Empty product fields stay hidden on the storefront.
      </s-banner>

      <s-section heading="What you get">
        <s-paragraph>
          Extra product-page content for technical products: overview text,
          specs, mix ratios, instructions, document downloads, SKU, and a
          material calculator.
        </s-paragraph>
      </s-section>

      <s-section heading="Available blocks">
        <s-stack direction="block" gap="base">
          {BLOCKS.map((block) => (
            <s-stack
              key={block.handle}
              direction="inline"
              gap="base"
              alignItems="center"
              justifyContent="space-between"
            >
              <s-stack direction="block" gap="none">
                <s-text type="strong">{block.title}</s-text>
                <s-text color="subdued">{block.detail}</s-text>
              </s-stack>
              <s-button href={addBlockHref(block.handle)}>Add</s-button>
            </s-stack>
          ))}
        </s-stack>
      </s-section>

      <s-section heading="Add blocks to your theme">
        <s-ordered-list>
          <s-list-item>
            Click Add on a block above, or open the product template in the
            theme editor.
          </s-list-item>
          <s-list-item>
            In Product information, place SKU directly under Price so it sits
            on the same row.
          </s-list-item>
          <s-list-item>
            Add the other blocks where you want them, then save.
          </s-list-item>
          <s-list-item>
            Preview a product that has metafield data filled in.
          </s-list-item>
        </s-ordered-list>
        <s-stack direction="inline" gap="base" paddingBlockStart="base">
          <s-button
            variant="primary"
            href="shopify:admin/themes/current/editor?template=product"
          >
            Open product template
          </s-button>
          <s-button variant="secondary" href="shopify:admin/products">
            Open products
          </s-button>
        </s-stack>
      </s-section>

      <s-section heading="Keeping content up to date">
        <s-paragraph>
          Edit product metafields in Products to change what each block shows.
          In Documents, you can override a download link or clear a button label
          to hide that button. Use Custom CSS in a block's settings if you need
          small style tweaks.
        </s-paragraph>
      </s-section>
    </s-page>
  );
}
