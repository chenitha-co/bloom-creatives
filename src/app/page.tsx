import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Plus, MoveUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const services = [
  { number: "01", title: "Brand strategy", detail: "A clear direction, thoughtful positioning and a system built to move your brand forward." },
  { number: "02", title: "Visual identity", detail: "Distinctive logos, typography and visual systems that make your brand instantly recognisable." },
  { number: "03", title: "Campaign design", detail: "Art direction and social-first creative that gives every message a stronger presence." },
  { number: "04", title: "Digital experiences", detail: "Purposeful websites and digital touchpoints designed to turn attention into action." }
];

const projects = [
  { title: "Lewis Hamilton", type: "Editorial poster · 2026", image: "/assets/posters/Lewis Hamilton 07.png" },
  { title: "Billie Eilish", type: "Music campaign · 2026", image: "/assets/posters/Billie Eilish 04.webp" },
  { title: "The Weeknd", type: "Visual campaign · 2026", image: "/assets/posters/The Weeknd Design 03.webp" }
];

export default function Home() {
  return (
    <main className="bloom-editorial">
      <SiteHeader />
      <section className="editorial-hero">
        <div className="editorial-hero-copy">
          <p className="editorial-kicker"><span /> Independent creative studio · Sri Lanka</p>
          <h1>Clarity first.<br/>Then the <em>system.</em></h1>
          <p className="editorial-lead">We build clear visual identities and digital experiences that help ambitious brands move forward.</p>
          <div className="editorial-actions">
            <Link href="/contact" className="editorial-pill editorial-pill-light">Start a project <span><ArrowUpRight size={16}/></span></Link>
            <Link href="/gallery" className="editorial-pill editorial-pill-dark">View our work</Link>
          </div>
        </div>
        <div className="editorial-portrait" aria-label="BLOOM CREATIVES founder portrait">
          <Image src="/assets/chenitha-portrait.png" alt="Creative portrait for BLOOM CREATIVES" fill priority sizes="(max-width: 800px) 90vw, 48vw"/>
        </div>
        <div className="editorial-side-note"><span>01 / 04</span><span>Strategy<br/>to identity<br/>to impact.</span></div>
        <div className="editorial-wordmark" aria-hidden="true">BLOOM</div>
      </section>

      <section className="editorial-services" id="services">
        <div className="editorial-section-intro">
          <h2>Clear systems for<br/>brand growth.</h2>
          <p>Strategy, identity, content and digital experiences — connected into one recognisable brand system.</p>
        </div>
        <div className="editorial-service-list">
          {services.map((service) => <article className="editorial-service-row" key={service.number}>
            <span className="editorial-number">[{service.number}]</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
            <span className="editorial-plus"><Plus size={17}/></span>
          </article>)}
        </div>
        <Link href="/contact" className="editorial-pill editorial-pill-light editorial-service-cta">Start a project <span><ArrowUpRight size={16}/></span></Link>
      </section>

      <section className="editorial-statement">
        <p className="editorial-studio-label">BLOOM<br/>CREATIVES</p>
        <h2>We shape brands with clarity and structure into recognition that lasts.</h2>
        <p className="editorial-statement-note">Creative thinking, considered design and consistent execution — built around your next chapter.</p>
        <div className="editorial-metrics">
          <article className="editorial-metric editorial-metric-image">
            <strong>100%</strong><span>Tailored direction</span><p>Every visual decision is made around your brand, not a template.</p>
          </article>
          <article className="editorial-metric editorial-metric-light">
            <strong>50+</strong><span>Creative explorations</span><p>Ideas shaped into distinctive visual outcomes.</p>
          </article>
          <article className="editorial-metric editorial-metric-image editorial-metric-second">
            <strong>360°</strong><span>Connected thinking</span><p>One coherent experience across every touchpoint.</p>
          </article>
        </div>
      </section>

      <section className="editorial-work" id="work">
        <div className="editorial-work-heading"><p className="editorial-kicker">Selected work / 2026</p><h2>Made to be<br/><em>remembered.</em></h2><Link href="/gallery" className="editorial-pill editorial-pill-dark">Explore all work <span><ArrowUpRight size={15}/></span></Link></div>
        <div className="editorial-project-grid">
          {projects.map((project, index) => <Link className={`editorial-project editorial-project-${index + 1}`} href="/gallery" key={project.title}>
            <div className="editorial-project-image"><Image src={project.image} alt={project.title + " poster design"} fill sizes="(max-width: 800px) 90vw, 32vw"/></div>
            <div className="editorial-project-meta"><div><h3>{project.title}</h3><p>{project.type}</p></div><MoveUpRight size={18}/></div>
          </Link>)}
        </div>
      </section>

      <section className="editorial-closing">
        <p className="editorial-kicker">The next chapter starts here</p>
        <h2>Make your brand<br/>impossible to <em>ignore.</em></h2>
        <Link href="/contact" className="editorial-pill editorial-pill-light">Start a project <span><ArrowUpRight size={16}/></span></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
