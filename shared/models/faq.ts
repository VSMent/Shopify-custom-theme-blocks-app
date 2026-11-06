import { gidToId, idToGid } from "../utils/gid";

export interface FAQ {
  question: string;
  answer: string;
  show_on_faq_page: boolean;
}

export type FAQSummary = FAQ & { id: string };

export const EMPTY_FAQ: FAQ = {
  question: "",
  answer: "",
  show_on_faq_page: true,
};

const primedFAQs = new Map<string, FAQ>();

export function primeFAQ(id: string, faq: FAQ) {
  primedFAQs.set(id, { ...faq });
}

export function getPrimedFAQ(id: string): FAQ | null {
  const faq = primedFAQs.get(id);
  return faq ? { ...faq } : null;
}

function gqlFetch(query: string, variables?: Record<string, unknown>) {
  return fetch("shopify:admin/api/2026-07/graphql.json", {
    method: "POST",
    body: JSON.stringify({ query, variables }),
  }).then((r) => r.json());
}

type FAQValues = {
  question?: string | null;
  answer?: string | null;
  // Admin may return a string if a bad write stored "true"/"false".
  show_on_faq_page?: boolean | string | null;
};

/** Coerce Shopify metaobject boolean fields that may arrive as strings. */
function toBool(value: unknown, fallback = true): boolean {
  if (typeof value === "boolean") return value;
  if (value === "true" || value === "1") return true;
  if (value === "false" || value === "0") return false;
  if (value == null) return fallback;
  return Boolean(value);
}

function fromValues(values: FAQValues): FAQ {
  return {
    question: values.question ?? "",
    answer: values.answer ?? "",
    show_on_faq_page: toBool(values.show_on_faq_page, true),
  };
}

function toWriteValues(faq: FAQ): FAQ {
  return {
    question: faq.question,
    answer: faq.answer,
    show_on_faq_page: toBool(faq.show_on_faq_page, true),
  };
}

export async function fetchFAQ(id: string): Promise<FAQ> {
  const json = await gqlFetch(
    `#graphql
    query FAQ($id: ID!) {
      metaobject(id: $id) {
        values
      }
    }`,
    { id: idToGid(id) },
  );

  const faq = fromValues(json.data.metaobject.values);
  primeFAQ(id, faq);
  return faq;
}

export async function listFAQs(): Promise<FAQSummary[]> {
  const json = await gqlFetch(
    `#graphql
    query FAQs {
      metaobjects(type: "$app:faq", first: 50, sortKey: "updated_at", reverse: true) {
        edges {
          node {
            id
            values
          }
        }
      }
    }`,
  );

  const faqs = json.data.metaobjects.edges.map(
    ({
      node,
    }: {
      node: { id: string; values: FAQValues };
    }) => ({
      id: node.id,
      ...fromValues(node.values),
    }),
  );

  for (const { id, ...faq } of faqs) {
    primeFAQ(gidToId(id), faq);
  }

  return faqs;
}

export async function createFAQ(faq: FAQ): Promise<string> {
  const values = toWriteValues(faq);
  const json = await gqlFetch(
    `#graphql
    mutation CreateMetaobject($metaobject: MetaobjectCreateInput!) {
      metaobjectCreate(metaobject: $metaobject) {
        metaobject { id }
        userErrors { field message }
      }
    }`,
    {
      metaobject: {
        type: "$app:faq",
        values,
      },
    },
  );
  const payload = json.data?.metaobjectCreate;
  const errors = payload?.userErrors as { message: string }[] | undefined;
  if (errors?.length) {
    throw new Error(errors.map((e) => e.message).join("; "));
  }
  return payload.metaobject.id;
}

export async function updateFAQ(
  id: string,
  faq: FAQ,
): Promise<void> {
  const values = toWriteValues(faq);
  const json = await gqlFetch(
    `#graphql
    mutation UpdateMetaobject($id: ID!, $metaobject: MetaobjectUpdateInput!) {
      metaobjectUpdate(id: $id, metaobject: $metaobject) {
        metaobject { id }
        userErrors { field message }
      }
    }`,
    {
      id: idToGid(id),
      metaobject: { values },
    },
  );
  const payload = json.data?.metaobjectUpdate;
  const errors = payload?.userErrors as { message: string }[] | undefined;
  if (errors?.length) {
    throw new Error(errors.map((e) => e.message).join("; "));
  }
  primeFAQ(id, values);
}

export async function deleteFAQ(id: string): Promise<void> {
  await gqlFetch(
    `#graphql
    mutation DeleteMetaobject($id: ID!) {
      metaobjectDelete(id: $id) {
        deletedId
      }
    }`,
    { id: idToGid(id) },
  );
}
