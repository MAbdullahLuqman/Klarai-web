"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import posthog from "posthog-js";

const key = "klarai_analytics_consent";

export default function CookieConsent() {
  const [panel, setPanel] = useState(null);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const saved = mounted ? localStorage.getItem(key) : null;
  const open = mounted && (panel === "open" || (panel !== "closed" && saved !== "accepted" && saved !== "rejected"));

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved === "accepted") posthog.opt_in_capturing({ captureEventName: false });
    else posthog.opt_out_capturing();

    const show = () => setPanel("open");
    window.addEventListener("klarai:cookie-settings", show);
    return () => window.removeEventListener("klarai:cookie-settings", show);
  }, []);

  const save = (value) => {
    localStorage.setItem(key, value);
    setPanel("closed");
    if (value === "accepted") posthog.opt_in_capturing({ captureEventName: false });
    else posthog.opt_out_capturing();
  };

  if (!open) return null;

  return (
    <section aria-label="Cookie preferences" className="fixed bottom-4 left-4 right-4 z-[10000] mx-auto max-w-xl rounded-xl border border-black/10 bg-[#f4efe4] p-5 text-[#2f3438] shadow-2xl">
      <h2 className="text-lg font-bold">Your cookie choices</h2>
      <p className="mt-2 text-sm">Essential storage keeps admin sign-in working. With your permission, we use PostHog analytics. If you submit an enquiry or run an audit, we may save your IP address and approximate city and country; ipwho.is may receive your IP for the lookup. This is separate from analytics cookies. You can change your analytics choice in the footer.</p>
      <Link href="/cookie-policy" className="mt-2 inline-block text-sm underline">Read the Cookie Policy</Link>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => save("rejected")} className="rounded-md border border-black/20 px-4 py-2 text-sm font-bold">Reject analytics</button>
        <button type="button" onClick={() => save("accepted")} className="rounded-md bg-[#ad5b2b] px-4 py-2 text-sm font-bold text-white">Accept analytics</button>
      </div>
    </section>
  );
}
