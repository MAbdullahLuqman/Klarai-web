"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import posthog from "posthog-js";
import { getVisitorLocation } from "@/lib/visitor-location";

export default function ServiceLeadForm({ service = "Service enquiry", source = "service_page" }) {
  const [form, setForm] = useState({ name: "", email: "", website: "", problem: "", company: "" });
  const [status, setStatus] = useState("idle");
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) return;
    if (form.company) return setStatus("sent");
    setStatus("saving");

    try {
      await addDoc(collection(db, "leads"), {
        source,
        service,
        name: form.name.trim(),
        email: form.email.trim(),
        website: form.website.trim(),
        problem: form.problem.trim(),
        ...(await getVisitorLocation()),
        capturedAt: serverTimestamp(),
      });
      posthog.capture("service_lead_submitted", { service });
      setStatus("sent");
      setForm({ name: "", email: "", website: "", problem: "", company: "" });
    } catch (error) {
      console.error("Service lead form failed:", error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="service-lead-success rounded-[1.1rem] border border-white/12 bg-white/8 p-6 text-left">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#e0b48b]">Sent</p>
        <h3 className="mt-3 text-2xl font-black tracking-tight">We will reply within one working day.</h3>
      </div>
    );
  }

  const inputClass = "h-14 w-full rounded-md border border-white/12 bg-white/10 px-4 text-sm font-bold text-white outline-none focus:border-[#e0b48b]";

  return (
    <form onSubmit={submit} className="grid self-start gap-3 rounded-[1.1rem] border border-white/10 bg-white/[0.04] p-4 text-left sm:grid-cols-2 sm:p-5">
      <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(event) => update("company", event.target.value)} className="hidden" />
      <label className="service-lead-field"><span>Name *</span><input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} className={inputClass} /></label>
      <label className="service-lead-field"><span>Work email *</span><input required type="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} className={inputClass} /></label>
      <label className="service-lead-field"><span>Website</span><input type="url" inputMode="url" value={form.website} onChange={(event) => update("website", event.target.value)} className={inputClass} /></label>
      <label className="service-lead-field"><span>What do you need help with?</span><textarea value={form.problem} onChange={(event) => update("problem", event.target.value)} rows={3} className={`${inputClass} h-28 resize-none py-4`} /></label>
      <button disabled={status === "saving"} className="h-14 rounded-md bg-[#ad5b2b] px-6 text-sm font-black text-white transition hover:bg-[#8d4822] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2">
        {status === "saving" ? "Sending..." : "Send details"}
      </button>
      {status === "error" && <p className="service-lead-error text-sm font-bold text-red-200 sm:col-span-2">Could not send this. Email abdullah@klarai.uk instead.</p>}
      <p className="text-xs text-white/60 sm:col-span-2">We may save your IP address and approximate city and country. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.</p>
    </form>
  );
}
