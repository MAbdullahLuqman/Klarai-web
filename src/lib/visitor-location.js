export async function getVisitorLocation() {
  let location = { country: null, city: null, ip: null };
  try {
    const response = await fetch("/api/visitor-location", { cache: "no-store" });
    if (response.ok) location = await response.json();
    if (location.country && location.city && location.ip) return location;
  } catch {}

  try {
    const response = await fetch("https://ipwho.is/?fields=success,ip,country_code,city", {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        const country = data.country_code?.toUpperCase();
        if (/^[A-Z]{2}$/.test(country || "") && (!location.country || location.country === country)) {
          location = {
            country,
            city: location.city || (typeof data.city === "string" ? data.city.trim().slice(0, 100) || null : null),
            ip: location.ip || (typeof data.ip === "string" && /^[0-9a-fA-F:.]{3,45}$/.test(data.ip) ? data.ip : null),
          };
        }
      }
    }
  } catch {}

  return location;
}
