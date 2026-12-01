import Link from "next/link";
import Image from "next/image";
import { db } from "@/lib/firebase";
import { doc } from "firebase/firestore";
import { canonical } from "@/lib/seo-config";
import { mergeServicePageContent } from "@/lib/service-page-content";
import { safeGetDoc } from "@/lib/firestore-safe";
import { stripHtml } from "@/lib/html";
import ServiceLeadForm from "@/components/ServiceLeadForm";

export const metadata = {
  title: "Services | Klarai",
  description: "Klarai services for SEO, AEO and high-converting web development.",
  alternates: {
    canonical: canonical("/services"),
  },
  openGraph: {
    url: canonical("/services"),
  },
};

const serviceCards = [
  {
    id: "aeo",
    path: "/services/aeo-services",
    tag: "Answer systems",
    visual: "AI answers",
    image: "/images/aeo-polar-bear.webp",
    fallbackTitle: "Answer Engine Optimisation",
    fallbackSub: "Structure your expertise so AI answer engines can understand, cite and recommend your brand.",
  },
  {
    id: "seo",
    path: "/services/seo-services",
    tag: "Search foundations",
    visual: "Search",
    image: "/images/seo-arctic-fox.webp",
    fallbackTitle: "Technical & Local SEO",
    fallbackSub: "Fix the architecture, speed, schema and local signals that make your site rankable.",
  },
  {
    id: "web",
    path: "/services/web-development",
    tag: "Conversion builds",
    visual: "Build",
    image: "/images/web-beluga.webp",
    fallbackTitle: "High-Converting Web Development",
    fallbackSub: "Build fast, modern sites that rank from day one and turn visitors into enquiries.",
  },
  {
    id: "technicalAudit",
    path: "/services/technical-seo-audit",
    tag: "Technical audits",
    visual: "Audit",
    image: "/images/technical-seo-seal.webp",
    fallbackTitle: "Technical SEO Audit",
    fallbackSub: "Find crawl, indexation, rendering and performance issues, then turn them into a fix plan.",
  },
  {
    id: "contentWriting",
    path: "/services/seo-content-writing-services",
    tag: "Content systems",
    visual: "Content",
    image: "/images/content-writing-musk-ox.webp",
    fallbackTitle: "SEO Content Writing Services",
    fallbackSub: "Plan and write useful pages around search intent, expert input, internal links and lead paths.",
  },
  {
    id: "whiteLabel",
    path: "/services/white-label-seo-agency",
    tag: "Agency delivery",
    visual: "Partner",
    image: "/images/white-label-penguins.webp",
    fallbackTitle: "White Label SEO Agency",
    fallbackSub: "Confidential SEO delivery support for agencies that need reliable technical and content work.",
  },
];

async function getServiceCard(service) {
  const docSnap = await safeGetDoc(doc(db, "pages", service.id), `pages/${service.id}`);
  const data = mergeServicePageContent(service.id, docSnap?.data?.() || {});

  return {
    ...service,
    title: stripHtml(data.hero?.h1) || service.fallbackTitle,
    sub: stripHtml(data.hero?.sub) || service.fallbackSub,
  };
}

export default async function ServicesHubPage() {
  const services = await Promise.all(serviceCards.map(getServiceCard));

  return <div className="site-page services-editorial">
    <div className="services-editorial-shell home-container">
      <header className="services-editorial-intro">
        <div className="services-editorial-intro-inner">
          <p className="home-eyebrow">What we do / 01—06</p>
          <h1 aria-label="Services">SER<br />VIC<br />ES<span aria-hidden="true">—</span></h1>
          <p>Search, AI answers and websites.<br />Built to help good businesses get found.</p>
          <Link href="/seoauditor" className="services-editorial-intro-link">Start with a free audit <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      <section className="services-editorial-list" aria-label="Klarai services">
        {services.map((service, index) => <article className="services-editorial-row" key={service.id}>
          <div className={`services-editorial-visual services-editorial-visual-${service.id}`} aria-hidden="true">
            {service.image && <Image src={service.image} alt="" fill sizes="(max-width: 600px) 150px, 300px" />}
            <span>{String(index + 1).padStart(2, "0")}</span>
            {!service.image && <strong>{service.visual}</strong>}
            <i>↗</i>
          </div>
          <div className="services-editorial-copy">
            <p className="services-editorial-meta">0{index + 1} / {service.tag}</p>
            <h2><Link href={service.path}>{service.title}</Link></h2>
            <Link href={service.path} className="services-editorial-discover">Discover <span aria-hidden="true">↗</span></Link>
            <p className="services-editorial-description">{service.sub}</p>
          </div>
        </article>)}
      </section>
    </div>
    <section className="services-editorial-end"><div className="home-container services-editorial-end-grid"><div className="services-editorial-end-copy"><p className="home-eyebrow">The next step / 07</p><h2>Let’s make your business <em>easier to find.</em></h2><p>Tell us what you’re working on. We’ll reply with a useful next step.</p><a href="mailto:abdullah@klarai.uk">Or email us directly ↗</a></div><div className="services-editorial-form"><p className="home-eyebrow">Start a conversation</p><h3>Tell us about your project.</h3><ServiceLeadForm service="Services enquiry" source="services_hub" /><p className="services-editorial-form-note">Only your name and email are required.</p></div></div></section>
  </div>;
}
