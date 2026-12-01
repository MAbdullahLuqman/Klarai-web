import Link from "next/link";
import Image from "next/image";

export default function HomepageServices({ services }) {
  return <div className="home-services-grid">
    {services.map((service, index) => {
      const Card = service.href ? Link : "article";
      return <Card key={service.href || service.title || index} {...(service.href ? { href: service.href } : {})} className="home-service-card">
      <div className={`home-service-surface${service.image ? " home-service-surface-with-image" : ""}`}><div className="home-card-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div>{service.image && <div className="home-service-image"><Image src={service.image} alt="" fill sizes="(max-width: 767px) 100vw, 400px" /></div>}<h3>{service.title}</h3><p>{service.body}</p>{service.cta && <span className="home-service-cta">{service.cta} <span aria-hidden="true">↗</span></span>}</div>
    </Card>;
    })}
  </div>;
}
