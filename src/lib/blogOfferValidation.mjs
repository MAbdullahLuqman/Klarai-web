export function normalizeBlogWebsite(value) {
  const raw = String(value || "").trim();
  if (!raw || /\s/.test(raw)) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".") || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function validateBlogOfferForm({ name, website, postcode, contact }) {
  if (!name || !postcode || !contact || !normalizeBlogWebsite(website)) {
    return "Complete all fields with a valid website, such as klarai.uk.";
  }
  if (!/^\S+@\S+\.\S+$/.test(contact) && !/^\+?[\d\s().-]{7,20}$/.test(contact)) {
    return "Enter a valid email address or WhatsApp number.";
  }
  return "";
}
