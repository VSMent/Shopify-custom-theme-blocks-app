export default function HomePage() {
  return (
    <s-page heading="Product metafield blocks">
      <s-section heading="What this app does">
        <s-paragraph>
          Theme app blocks that display product metafields (custom.*) on the
          product page: short description, technical specs, mix ratio,
          instructions, and document links (bulletin / SDS).
        </s-paragraph>
        <s-paragraph>
          Empty metafields are hidden. This app only renders existing product
          data on the storefront.
        </s-paragraph>
      </s-section>

      <s-section heading="Add blocks to your theme">
        <s-paragraph>
          1. Run shopify app dev (or deploy) so blocks appear under Apps in the
          theme editor.
        </s-paragraph>
        <s-paragraph>
          2. Online Store → Themes → Customize (use a theme copy for staging).
        </s-paragraph>
        <s-paragraph>
          3. Open the Default product template → Product information.
        </s-paragraph>
        <s-paragraph>
          4. After the native Description block, add: Short description,
          Technical data, Mix ratio, Instructions, Documents.
        </s-paragraph>
        <s-paragraph>
          5. Disable any empty SDS placeholder accordion once Documents is in
          place.
        </s-paragraph>
      </s-section>

      <s-section heading="QA">
        <s-paragraph>
          Test with a product that has a full metafield set and one with only a
          few fields filled, to confirm empty values stay hidden.
        </s-paragraph>
      </s-section>
    </s-page>
  );
}
