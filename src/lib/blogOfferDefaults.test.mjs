import assert from "node:assert/strict";
import test from "node:test";
import { blogOfferBoxForPost } from "./blogOfferDefaults.mjs";

test("existing posts default on and an editor can switch them off", () => {
  assert.equal(blogOfferBoxForPost({}, "seo-for-plumbers").enabled, true);
  assert.equal(blogOfferBoxForPost({ offerBox: { enabled: false, price: "$299", showExitModal: false } }, "seo-for-plumbers").enabled, true);
  assert.equal(blogOfferBoxForPost({ offerBox: { enabled: false, heading: "Custom offer" } }, "seo-for-plumbers").enabled, false);
  assert.equal(blogOfferBoxForPost({}, "new-post").enabled, false);
  assert.match(blogOfferBoxForPost({}, "seo-for-plumbers").heading, /plumbing/);
});
