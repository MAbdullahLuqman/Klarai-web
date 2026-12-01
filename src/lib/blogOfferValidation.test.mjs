import assert from "node:assert/strict";
import test from "node:test";
import { normalizeBlogWebsite, validateBlogOfferForm } from "./blogOfferValidation.mjs";

const lead = { name: "Alex", website: "https://example.com", postcode: "M1", contact: "alex@example.com" };

test("accepts valid email or WhatsApp and rejects invalid contact and URL", () => {
  assert.equal(validateBlogOfferForm(lead), "");
  assert.equal(validateBlogOfferForm({ ...lead, website: "klarai.uk" }), "");
  assert.equal(normalizeBlogWebsite("klarai.uk"), "https://klarai.uk/");
  assert.equal(normalizeBlogWebsite("example.com/services"), "https://example.com/services");
  assert.equal(validateBlogOfferForm({ ...lead, contact: "+44 7700 900123" }), "");
  assert.match(validateBlogOfferForm({ ...lead, website: "javascript:alert(1)" }), /valid website/);
  assert.match(validateBlogOfferForm({ ...lead, contact: "not a contact" }), /valid email/);
  assert.match(validateBlogOfferForm({ ...lead, postcode: "" }), /Complete all fields/);
});
