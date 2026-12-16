import React from "react";

export const revalidate = 0;
import { canonical } from "@/lib/seo-config";

export const metadata = {
  title: "Privacy Policy | Klarai",
  description: "How Klarai collects, uses, and protects your data.",
  robots: "noindex, nofollow",
  alternates: {
    canonical: canonical("/privacy-policy"),
  },
};

const sections = [
  [
    "Introduction",
    "Welcome to Klarai. We respect your privacy and are committed to protecting your personal data. This policy explains how we look after your personal data when you visit our website and tells you about your privacy rights.",
  ],
  [
    "The data we collect",
    "We may collect identity data, contact data, and technical data such as browser type, IP address, time zone setting, device information, and website interaction data.",
  ],
  [
    "Visitor location on enquiries and scans",
    "When you send an enquiry or run the SEO auditor, we save your IP address and approximate city and country with that record when available. We use our hosting provider's location signal or a browser request to ipwho.is, which also receives your IP address. We use this information to understand where requests come from and review misuse. We rely on our legitimate interests for this processing. The location can be wrong, for example when you use a VPN. The data stays with the lead or scan until we delete that record. The lookup does not use our analytics cookies and does not depend on your analytics choice. You can contact us to object to this processing.",
  ],
  [
    "How we use your data",
    "We use your personal data when the law allows us to, including when we need to respond to an enquiry, perform a contract, improve our services, protect the website, or comply with a legal obligation.",
  ],
  [
    "Analytics and cookies",
    "We use PostHog analytics only after you accept optional analytics cookies. You can change your choice through Cookie settings in the footer. See our Cookie Policy for more detail.",
  ],
  [
    "PDF report clicks",
    "When you select Download PDF after an SEO audit, we count the click and save the last click time with that scan. The button opens your browser's print dialog; we cannot tell whether you saved a PDF.",
  ],
  [
    "SEO audit follow-ups",
    "If you enter your email after an audit, we save it with the audited website, score, scan reference when available, and your marketing choice so we can reply about your results. The audit and PDF remain available without an email. We send marketing emails only when you separately opt in; you can unsubscribe at any time. We keep the enquiry until we delete it or you ask us to erase it, subject to any legal obligations.",
  ],
  [
    "Contact us",
    "If you have questions about this privacy policy or our privacy practices, contact us at abdullah@klarai.uk.",
  ],
];

export default function PrivacyPolicy() {
  return (
    <div className="site-detail site-reading min-h-screen bg-[#f4efe4] px-5 pb-24 pt-32 text-[#2f3438] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-[10px] font-black uppercase tracking-[0.24em] text-black/36">
          Legal
        </p>
        <h1 className="font-serif text-6xl font-medium leading-[0.96] tracking-tight sm:text-8xl">
          Privacy Policy
        </h1>
        <p className="mt-8 text-sm font-medium text-black/48">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="mt-12 divide-y divide-black/10 rounded-[1.1rem] border border-black/8 bg-white">
          {sections.map(([title, body], index) => (
            <section key={title} className="grid gap-4 p-7 md:grid-cols-[0.22fr_0.78fr]">
              <div className="text-3xl font-black tracking-tight text-[#ad5b2b]">0{index + 1}</div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">{title}</h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-black/56">{body}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
