// The live price book from the Platform Console (server-side only).
//
// GET <FLUIDS_API_URL>/public/catalog/fluids returns the published version the
// console marks live. Next caches the response for REVALIDATE seconds, so a price
// published in the console shows on the site within about five minutes.
// If the console cannot be reached, or answers with something that does not look
// like a price book, the site falls back to data/pricing.js and keeps working.

import { fallbackBook } from "@/data/pricing";

const API = (process.env.FLUIDS_API_URL || "https://fluids-v3.vercel.app").replace(/\/+$/, "");
export const REVALIDATE = 300;

const looksValid = (d) =>
  d && typeof d === "object" && d.constants && Array.isArray(d.bands) && d.bands.length > 0 &&
  Array.isArray(d.bundles) && d.bundles.length > 0 && Array.isArray(d.tiers) &&
  ["shared", "dedicated", "perpetual"].every((t) => d.tiers.some((x) => x.id === t)) &&
  Array.isArray(d.services) && Array.isArray(d.supportPlans) && Array.isArray(d.faq) &&
  d.implementationPackages && typeof d.implementationPackages === "object";

// The console's live price book still carries one answer written before Accounts
// went live ("is coming with Pradrava Accounting"). Only that sentence is
// replaced; once the owner edits the answer in the console, theirs shows.
function freshFaq(faq) {
  return faq.map((f) => {
    if (!/coming with Pradrava Accounting/.test(f.a)) return f;
    return fallbackBook.faq.find((x) => x.q === f.q) || f;
  });
}

export async function getPricingBook() {
  try {
    const res = await fetch(`${API}/public/catalog/fluids`, {
      next: { revalidate: REVALIDATE, tags: ["price-book"] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const body = await res.json();
    if (!looksValid(body?.data)) throw new Error("not a price book");
    return { ...body.data, faq: freshFaq(body.data.faq), source: "console", version: body.version_id };
  } catch (err) {
    console.warn(`[catalog] using the built-in prices: ${err?.message || err}`);
    return { ...fallbackBook, source: "fallback", version: null };
  }
}
