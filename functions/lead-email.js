const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function leadEmail(lead) {
  return [lead.email, lead.contact].map((value) => String(value || "").trim()).find((value) => emailPattern.test(value)) || null;
}

export function ownerMessage(lead) {
  return [
    `Name: ${lead.name || "Not provided"}`,
    `Contact: ${lead.contact || lead.email || lead.phone || "Not provided"}`,
    `Website: ${lead.website || "Not provided"}`,
    `Target area: ${lead.postcode || "Not provided"}`,
    `Goal: ${lead.primaryGoal || lead.goal || "Not provided"}`,
    `Service: ${lead.service || "Not provided"}`,
    `Blog: ${lead.sourceBlogSlug ? `https://klarai.uk/blog/${lead.sourceBlogSlug}` : "Not provided"}`,
    `Offer price: ${lead.offerPrice || "Not provided"}`,
    `Message: ${lead.message || lead.problem || "Not provided"}`,
    `Source: ${lead.source || "Not provided"}`,
  ].join("\n");
}
