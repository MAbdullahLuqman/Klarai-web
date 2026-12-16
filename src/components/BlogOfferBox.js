"use client";

import { useEffect, useId, useRef, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { db } from "@/lib/firebase";
import { normalizeBlogWebsite, validateBlogOfferForm } from "@/lib/blogOfferValidation.mjs";
import posthog from "posthog-js";
import { getVisitorLocation } from "@/lib/visitor-location";

const goals = [
  "More Emergency / Call-Out Jobs",
  "More High-Ticket Installs / Projects",
  "Rank in Local Google Map Pack",
  "Full 5-Keyword Strategy ($299)",
];
const dismissedKey = "klarai_offer_dismissed";
const sevenDays = 7 * 24 * 60 * 60 * 1000;

function suppressModal() {
  try { localStorage.setItem(dismissedKey, String(Date.now() + sevenDays)); } catch { /* Storage may be unavailable. */ }
}

export function BlogOfferForm({ offer, slug, title }) {
  const id = useId();
  const [form, setForm] = useState({ name: "", website: "", postcode: "", contact: "", primaryGoal: "", company: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (status === "saving") return;
    if (form.company) { setStatus("sent"); suppressModal(); return; }

    const name = form.name.trim();
    const website = normalizeBlogWebsite(form.website);
    const postcode = form.postcode.trim();
    const contact = form.contact.trim();
    const validationError = validateBlogOfferForm({ name, website: form.website, postcode, contact });
    if (validationError) {
      setError(validationError);
      return;
    }

    setStatus("saving");
    setError("");
    try {
      await addDoc(collection(db, "leads"), {
        source: "blog_offer",
        name,
        website,
        postcode,
        contact,
        primaryGoal: form.primaryGoal,
        sourceBlogSlug: slug,
        sourceBlogTitle: title,
        offerPrice: offer.price || "$299",
        ...(await getVisitorLocation()),
        createdAt: serverTimestamp(),
      });
      posthog.capture("blog_offer_requested", { primary_goal: form.primaryGoal || "not_selected" });
      setStatus("sent");
      suppressModal();
    } catch (submissionError) {
      console.error("Blog offer form failed:", submissionError);
      setError("Could not send your request. Please try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") return <p role="status" className="rounded-lg border border-stone-300 bg-[#EFECE6] p-4 text-sm font-semibold text-[#1C1917]">Request received — check your WhatsApp or inbox within 24 hours.</p>;

  const fieldClass = "min-h-11 w-full rounded-md border border-[#D8D2C9] bg-[#FAF8F5] px-3.5 text-[#1C1917] outline-none placeholder:text-stone-500 focus:border-[#1C1917]";
  return (
    <form onSubmit={submit} className="grid gap-2" aria-label="Blog offer enquiry">
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company} onChange={(event) => update("company", event.target.value)} className="hidden" />
      <label className="sr-only" htmlFor={`${id}-name`}>Your Name</label>
      <input id={`${id}-name`} required autoComplete="name" placeholder="Your Name" value={form.name} onChange={(event) => update("name", event.target.value)} className={fieldClass} />
      <label className="sr-only" htmlFor={`${id}-website`}>Website URL</label>
      <input id={`${id}-website`} required type="text" inputMode="url" autoComplete="url" placeholder="Website (e.g. klarai.uk)" value={form.website} onChange={(event) => update("website", event.target.value)} className={fieldClass} />
      <label className="sr-only" htmlFor={`${id}-postcode`}>Target Area / Postcode</label>
      <input id={`${id}-postcode`} required placeholder="Target Area / Postcode" value={form.postcode} onChange={(event) => update("postcode", event.target.value)} className={fieldClass} />
      <label className="sr-only" htmlFor={`${id}-contact`}>WhatsApp Number or Email</label>
      <input id={`${id}-contact`} required placeholder="WhatsApp / email" value={form.contact} onChange={(event) => update("contact", event.target.value)} className={fieldClass} />
      <label className="sr-only" htmlFor={`${id}-goal`}>Primary goal</label>
      <select id={`${id}-goal`} value={form.primaryGoal} onChange={(event) => update("primaryGoal", event.target.value)} className={fieldClass}>
        <option value="">Your main goal (optional)</option>
        {goals.map((goal) => <option key={goal} value={goal}>{goal}</option>)}
      </select>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={status === "saving"} className="mt-1 min-h-11 rounded-lg bg-[#1C1917] px-4 py-2.5 text-sm font-semibold leading-tight text-[#F5F2EB] transition-colors hover:bg-stone-800 active:scale-[0.98] disabled:opacity-60">
        {status === "saving" ? "Sending…" : offer.ctaText || "Get My 5-Keyword Plan →"}
      </button>
      <p className="pt-1 text-[11px] leading-snug text-stone-500">No calls or commitment. We may save your IP address and approximate city and country. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.</p>
    </form>
  );
}

export function BlogOfferBox({ offer, slug, title }) {
  return (
    <section aria-label="Blog offer" className="blog-offer rounded-xl border border-[#D8D2C9] bg-[#EFECE6] p-6 text-[#1C1917] sm:p-7 lg:grid lg:grid-cols-[1fr_0.9fr] lg:gap-8">
      <div className="mb-6 lg:mb-0">
        {offer.badge && <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-600"><span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A65B32]" />{offer.badge}</p>}
        <h2 className="mb-4 leading-tight tracking-tight text-[#1C1917]">{offer.heading || "Your 5-keyword growth strategy"}</h2>
        {offer.description && <p className="mb-5 text-sm leading-relaxed text-stone-700">{offer.description}</p>}
        {(offer.price || offer.compareAtPrice) && <p className="flex items-baseline gap-2 border-t border-[#D8D2C9] pt-4"><strong className="text-2xl font-semibold">{offer.price || "$299"}</strong>{offer.compareAtPrice && <del className="text-sm text-stone-500">{offer.compareAtPrice}</del>}<span className="ml-auto text-[11px] uppercase tracking-wider text-stone-500">one time</span></p>}
      </div>
      <div className="lg:border-l lg:border-[#D8D2C9] lg:pl-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-600">Tell us where to focus</p>
        <BlogOfferForm offer={offer} slug={slug} title={title} />
      </div>
    </section>
  );
}

export function BlogOfferExitModal({ offer, slug, title }) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dismissed = () => {
      try { return Number(localStorage.getItem(dismissedKey)) > Date.now(); } catch { return false; }
    };
    if (dismissed()) return;
    let shown = false;
    const show = () => { if (!shown && !dismissed()) { shown = true; setOpen(true); } };
    const leave = (event) => {
      if (window.matchMedia("(min-width: 1024px) and (hover: hover)").matches && event.clientY <= 0) show();
    };
    const scroll = () => {
      if (window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.6) show();
    };
    document.addEventListener("mouseleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { document.removeEventListener("mouseleave", leave); window.removeEventListener("scroll", scroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") { suppressModal(); setOpen(false); }
      if (event.key === "Tab") {
        const controls = [...document.querySelectorAll("[data-blog-offer-modal] button, [data-blog-offer-modal] input:not([tabindex='-1']), [data-blog-offer-modal] select")];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); previousFocus?.focus?.(); };
  }, [open]);

  const close = () => { suppressModal(); setOpen(false); };
  return (
    <AnimatePresence>
      {open && <motion.div key="blog-offer-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="blog-offer-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-stone-950/40 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
        <motion.div data-blog-offer-modal role="dialog" aria-modal="true" aria-labelledby="blog-offer-modal-heading" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 30 }} className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[430px] overflow-y-auto rounded-xl border border-stone-300 bg-[#FAF8F5] p-6 text-[#1C1917] sm:aspect-square">
          <button ref={closeButton} type="button" onClick={close} aria-label="Close offer" className="absolute right-4 top-3 rounded p-2 text-stone-600 hover:bg-[#EFECE6]">×</button>
          {offer.badge && <p className="mb-3 pr-8 text-[10px] font-semibold uppercase tracking-wider">{offer.badge}</p>}
          <h2 id="blog-offer-modal-heading" className="mb-2 pr-6 text-xl font-semibold leading-tight">{offer.heading || "Your 5-keyword growth strategy"}</h2>
          {(offer.price || offer.compareAtPrice) && <p className="mb-2 flex items-baseline gap-2"><strong className="text-xl">{offer.price || "$299"}</strong>{offer.compareAtPrice && <del className="text-sm text-stone-500">{offer.compareAtPrice}</del>}</p>}
          {offer.description && <p className="mb-4 text-sm leading-relaxed text-stone-700">{offer.description}</p>}
          <BlogOfferForm offer={offer} slug={slug} title={title} />
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  );
}
