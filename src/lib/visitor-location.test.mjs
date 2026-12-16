import test from "node:test";
import assert from "node:assert/strict";
import { GET } from "../app/api/visitor-location/route.js";
import { getVisitorLocation } from "./visitor-location.js";

test("validates hosting location headers", async () => {
  const request = new Request("http://localhost/api/visitor-location", { headers: {
    "x-vercel-ip-country": "GB",
    "x-vercel-ip-city": "London%20City",
    "x-vercel-forwarded-for": "203.0.113.4, 10.0.0.1",
  } });
  const response = await GET(request);
  assert.deepEqual(await response.json(), { country: "GB", city: "London City", ip: "203.0.113.4" });
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("falls back when hosting location is unavailable", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (url) => Response.json(
      url.startsWith("/api/")
        ? { country: null, city: null, ip: null }
        : { success: true, country_code: "PK", city: "Karachi", ip: "203.0.113.5" }
    );
    assert.deepEqual(await getVisitorLocation(), { country: "PK", city: "Karachi", ip: "203.0.113.5" });

    globalThis.fetch = async (url) => Response.json(
      url.startsWith("/api/")
        ? { country: "GB", city: "London", ip: "203.0.113.4" }
        : { success: true, country_code: "PK", city: "Karachi", ip: "203.0.113.5" }
    );
    assert.deepEqual(await getVisitorLocation(), { country: "GB", city: "London", ip: "203.0.113.4" });

    globalThis.fetch = async (url) => Response.json(
      url.startsWith("/api/")
        ? { country: "GB", city: null, ip: "203.0.113.4" }
        : { success: true, country_code: "PK", city: "Karachi", ip: "203.0.113.5" }
    );
    assert.deepEqual(await getVisitorLocation(), { country: "GB", city: null, ip: "203.0.113.4" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
