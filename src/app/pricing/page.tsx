import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const prices = [
  { name: "Logo Design", detail: "A distinctive logo for your brand.", lkr: "LKR 3,000+", usd: "USD $10+" },
  { name: "Social Media Story", detail: "A designed story visual for your social platforms.", lkr: "LKR 1,500", usd: "USD $5" },
  { name: "Flyer Design", detail: "A clean and engaging promotional flyer.", lkr: "LKR 1,000", usd: "USD $4" },
  { name: "Poster Design", detail: "A creative poster for your event, campaign or idea.", lkr: "LKR 1,000", usd: "USD $4" },
  { name: "YouTube Thumbnail", detail: "A bold thumbnail designed to earn attention.", lkr: "LKR 2,500+", usd: "USD $8+" },
  { name: "Banner Design", detail: "A visual banner for digital or print use.", lkr: "LKR 1,500+", usd: "USD $5+" },
  { name: "CV Design", detail: "A polished, professional CV layout.", lkr: "LKR 1,000+", usd: "USD $4+" },
  { name: "Business Card (2 Sides)", detail: "A coordinated two-sided business card design.", lkr: "LKR 2,500+", usd: "USD $8+" },
  { name: "Clothing Brand Design", detail: "Visual direction and design for a clothing brand.", lkr: "LKR 10,000+", usd: "USD $33+" },
  { name: "Website Design", detail: "A modern website design shaped around your goals.", lkr: "LKR 9,000+", usd: "USD $30+" }
];

function Navigation() {
  return <>
    <nav className="desktop-nav" aria-label="Main navigation">
      <Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/gallery">Selected work</Link><Link href="/contact">Contact</Link>
    </nav>
    <details className="mobile-menu">
      <summary>MENU <span>＋</span></summary>
      <nav aria-label="Mobile navigation">
        <Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/gallery">Selected work</Link><Link href="/contact">Contact</Link>
      </nav>
    </details>
  </>;
}

export default function PricingPage() {
  return <main className="inner-page">
    <header className="site-header">
      <Link className="brand" href="/" aria-label="BLOOM CREATIVES home"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42} priority/><span>BLOOM <i>CREATIVES</i></span></Link>
      <Navigation />
      <Link className="header-cta" href="/contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></Link>
    </header>
    <section className="section-wrap pricing-page">
      <p className="eyebrow">CLEAR STARTING POINTS. THOUGHTFUL DESIGN.</p>
      <h1>Good design<br/><span>has value.</span></h1>
      <p className="page-lead">Explore starting prices for selected creative services. Every project is different, so the final quote is confirmed after understanding your scope and requirements.</p>
      <div className="price-grid">
        {prices.map((price, index) => <article className="price-card" key={price.name}>
          <span className="price-index">{String(index + 1).padStart(2, "0")}</span>
          <h2>{price.name}</h2>
          <p>{price.detail}</p>
          <div className="price-values"><strong>{price.lkr}</strong><span>{price.usd}</span></div>
          <Link href={`/contact?service=${encodeURIComponent(price.name)}`} aria-label={`Enquire about ${price.name}`}>ENQUIRE <ArrowUpRight size={15}/></Link>
        </article>)}
      </div>
      <p className="price-note">USD amounts are approximate reference prices. Final quotations may vary according to project scope, complexity and the applicable exchange rate. Additional requirements may affect the final price.</p>
      <div className="pricing-help"><div><p className="eyebrow">NEED SOMETHING CUSTOM?</p><h2>Let&apos;s discuss<br/><span>your project.</span></h2></div><Link className="footer-cta" href="/contact">REQUEST A QUOTE <ArrowUpRight size={18}/></Link></div>
    </section>
    <footer className="footer section-wrap">
      <p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p>
      <h2>Let&apos;s make<br/><span>something.</span></h2>
      <p className="footer-copy">Tell me a little about it. Let&apos;s bring it to life with thoughtful design.</p>
      <Link className="footer-cta" href="/contact">CONTACT US <ArrowUpRight size={18}/></Link>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} BLOOM CREATIVES</span><div><Link href="https://www.behance.net/chenithakodithu" target="_blank" rel="noreferrer">BEHANCE</Link><Link href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank" rel="noreferrer">UPWORK</Link><Link href="https://www.fiverr.com/s/qbjaReV" target="_blank" rel="noreferrer">FIVERR</Link></div><span>DESIGNED WITH INTENTION.</span></div>
    </footer>
  </main>;
}
