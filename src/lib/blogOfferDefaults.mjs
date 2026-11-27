const legacySlugs = new Set([
  "aeo-vs-seo-vs-geo",
  "agencies-that-redesign-websites-for-fast-growing-saas-companies",
  "how-to-do-seo-for-accountants",
  "how-to-do-seo-for-dentists",
  "how-to-rank-google-ai-overviews-uk",
  "plumbing-seo-keywords",
  "saas-website-design-agency",
  "seo-for-garages-uk",
  "seo-for-plumbers",
  "what-is-answer-engine-optimisation",
  "what-technical-seo-audit-includes",
]);

const niches = {
  "seo-for-plumbers": "plumbing",
  "plumbing-seo-keywords": "plumbing",
  "how-to-do-seo-for-accountants": "accounting",
  "how-to-do-seo-for-dentists": "dental",
  "seo-for-garages-uk": "MOT and repair",
  "saas-website-design-agency": "SaaS buyer",
  "agencies-that-redesign-websites-for-fast-growing-saas-companies": "SaaS buyer",
};

export function defaultBlogOfferBox(slug) {
  const niche = niches[slug];
  return {
    enabled: false,
    badge: "5-KEYWORD SEO SPRINT",
    heading: niche
      ? `Find 5 ${niche} searches worth ranking for`
      : "Find 5 high-value searches worth ranking for",
    description: "We’ll review your site and competitors, choose five high-intent keywords, and send a clear action plan. One-time $299. No retainer.",
    price: "$299",
    compareAtPrice: "$699",
    ctaText: "Get My 5-Keyword Plan →",
    showExitModal: false,
  };
}

export function blogOfferBoxForPost(post, slug) {
  const stored = post?.offerBox || {};
  const base = defaultBlogOfferBox(slug);
  if (!legacySlugs.has(slug)) return { ...base, ...stored };
  // The old editor saved a minimal disabled object on plumbers before offer activation.
  const explicitlyDisabled = stored.enabled === false && ["badge", "heading", "description", "ctaText", "compareAtPrice"].some((key) => typeof stored[key] === "string" && stored[key].trim());
  return { ...base, ...stored, enabled: !explicitlyDisabled };
}
