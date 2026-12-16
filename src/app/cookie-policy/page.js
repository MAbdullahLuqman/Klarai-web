import Link from "next/link";
import { canonical } from "@/lib/seo-config";

export const metadata = {
  title: "Cookie Policy | Klarai",
  description: "How Klarai uses browser storage and how to manage analytics cookies.",
  alternates: { canonical: canonical("/cookie-policy") },
};

export default function CookiePolicy() {
  return (
    <div className="site-detail site-reading min-h-screen bg-[#f4efe4] px-5 pb-24 pt-32 text-[#2f3438] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-[10px] font-black uppercase tracking-[0.24em] text-black/36">Legal</p>
        <h1 className="font-serif text-6xl font-medium leading-[0.96] tracking-tight sm:text-8xl">Cookie Policy</h1>
        <p className="mt-8 text-sm font-medium text-black/48">Last updated: 17 December 2026</p>
        <div className="mt-12 space-y-8 rounded-[1.1rem] border border-black/8 bg-white p-7 text-base leading-relaxed">
          <section><h2 className="text-2xl font-bold">What we store</h2><p className="mt-2">We store your analytics choice in your browser so we can remember it. Firebase Authentication may use browser storage to keep an administrator signed in. These functions are needed to provide the choice and admin access.</p></section>
          <section><h2 className="text-2xl font-bold">Optional analytics</h2><p className="mt-2">If you accept analytics, PostHog may use cookies and local storage to recognise visits and measure how the website is used. We keep PostHog tracking and its persistence off until you accept. If you reject, we do not enable PostHog analytics in your browser.</p></section>
          <section><h2 className="text-2xl font-bold">Location on submissions</h2><p className="mt-2">When you submit an enquiry or run the SEO auditor, we may save your IP address and approximate city and country. We use our hosting provider’s location signal or a browser request to ipwho.is. This lookup does not set an analytics cookie and happens regardless of your analytics choice. See our Privacy Policy for details.</p></section>
          <section><h2 className="text-2xl font-bold">Change your choice</h2><p className="mt-2">Use “Cookie settings” in the footer to accept or reject analytics at any time. Rejecting disables future PostHog capture in this browser. You can also clear site data in your browser settings.</p></section>
          <section><h2 className="text-2xl font-bold">Contact</h2><p className="mt-2">For questions, email <a className="underline" href="mailto:abdullah@klarai.uk">abdullah@klarai.uk</a>. See our <Link className="underline" href="/privacy-policy">Privacy Policy</Link> for information about personal data.</p></section>
        </div>
      </div>
    </div>
  );
}
