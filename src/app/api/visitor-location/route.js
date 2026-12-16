import { isIP } from "node:net";

export async function GET(request) {
  const countryHeader = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  const country = /^[A-Z]{2}$/.test(countryHeader || "") && countryHeader !== "XX" ? countryHeader : null;
  const cityHeader = request.headers.get("x-vercel-ip-city");
  let city = null;
  if (country && cityHeader) {
    try { city = decodeURIComponent(cityHeader).trim().slice(0, 100) || null; } catch {}
  }
  const address = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  const ip = country && isIP(address || "") ? address : null;

  return Response.json({ country, city, ip }, { headers: { "Cache-Control": "no-store" } });
}
