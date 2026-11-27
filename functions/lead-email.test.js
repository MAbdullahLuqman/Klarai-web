import assert from "node:assert/strict";
import test from "node:test";
import { leadEmail, ownerMessage } from "./lead-email.js";

test("email leads receive a reply and phone-only leads are routed to the owner", () => {
  assert.equal(leadEmail({ email: "alex@example.com" }), "alex@example.com");
  assert.equal(leadEmail({ contact: "alex@example.com" }), "alex@example.com");
  assert.equal(leadEmail({ contact: "+44 7700 900123" }), null);
  assert.match(ownerMessage({ sourceBlogSlug: "seo-for-plumbers", contact: "+44 7700 900123" }), /blog\/seo-for-plumbers/);
});
