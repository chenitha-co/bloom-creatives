import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Instagram } from "lucide-react";

const work = [
  { title: "Lewis Hamilton", type: "Motorsport editorial", image: "/assets/posters/Lewis Hamilton 07.png", className: "work-large" },
  { title: "Billie Eilish", type: "Music campaign artwork", image: "/assets/posters/Billie Eilish 04.webp", className: "" },
  { title: "The Last Sunset", type: "Creative poster design", image: "/assets/posters/hero-last-sunset.webp", className: "" }
];

function Navigation() {
  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/gallery">Selected work</Link><Link href="/contact">Contact</Link>
      </nav>
      <details className="mobile-menu">
        <summary>MENU <span>＋</span></summary>
        <nav aria-label="Mobile navigation">
          <Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/gallery">Selected work</Link><Link href="/contact">Contact</Link>
        </nav>
      </details>
    </>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="BLOOM CREATIVES home">
          <Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42} priority />
          <span>BLOOM <i>CREATIVES</i></span>
        </Link>
        <Navigation />
        <Link className="header-cta" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={15} /></Link>
      </header>
      <section className="hero">
        <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT CREATIVE STUDIO · EST. BLOOM</div>
        <h1>Designing the<br /><span>next visual era.</span></h1>
        <div className="hero-bottom">
          <p>Thoughtful design. Distinctive identities.<br />Visual stories made to leave a mark.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={24} /></a>
          <span className="hero-index">01 / 04 — CREATIVE DIRECTION</span>
        </div>
        <div className="hero-orbit" aria-hidden="true"><span>B</span></div>
      </section>
      <section className="intro section-wrap" id="about">
        <p className="eyebrow">01 — A LITTLE INTRODUCTION</p>
        <div className="intro-grid">
          <h2>Ideas shaped<br />into <span>visual impact.</span></h2>
          <div><p>BLOOM CREATIVES is an independent creative studio focused on building meaningful visual experiences — from expressive graphic design to thoughtful digital spaces.</p><Link className="text-link" href="/about">MEET THE DESIGNER <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>
      <section className="work-section section-wrap" id="work">
        <div className="section-heading"><div><p className="eyebrow">02 — SELECTED WORK</p><h2>A few things<br />we&apos;ve <span>made.</span></h2></div><p>A selection of visual experiments,<br />identities and stories.</p></div>
        <div className="work-grid">
          {work.map((item, index) => <article className={`work-card ${item.className}`} key={item.title}>
            <div className="work-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 50vw" priority={index === 0} /></div>
            <div className="work-meta"><div><h3>{item.title}</h3><p>{item.type}</p></div><span>0{index + 1}</span></div>
          </article>)}
        </div>
        <Link className="text-link all-work" href="/gallery">EXPLORE THE GALLERY <ArrowUpRight size={16} /></Link>
      </section>
      <section className="services section-wrap" id="services">
        <p className="eyebrow">03 — WHAT WE DO</p>
        <div className="services-row"><h2>Design with<br /><span>purpose.</span></h2><div className="service-list"><p>01 <span>Brand identity & logo design</span></p><p>02 <span>Posters & campaign visuals</span></p><p>03 <span>Social media design</span></p><p>04 <span>Web design & digital experiences</span></p></div></div>
      </section>
      <footer className="footer section-wrap" id="contact">
        <p className="eyebrow">04 — HAVE SOMETHING IN MIND?</p>
        <h2>Let&apos;s make<br /><span>something.</span></h2>
        <p className="footer-copy">Have a project, collaboration or creative idea? Tell me a little about it. Let&apos;s bring it to life with thoughtful design.</p>
        <Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18} /></Link>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} BLOOM CREATIVES</span><div><Link href="https://www.behance.net/chenithakodithu" target="_blank">BEHANCE</Link><Link href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank">UPWORK</Link><Link href="https://www.fiverr.com/s/qbjaReV" target="_blank">FIVERR</Link><Link href="https://www.instagram.com/bloom.creativess/" target="_blank" aria-label="Instagram"><Instagram size={15} /></Link></div><span>DESIGNED WITH INTENTION.</span></div>
      </footer>
    </main>
  );
}
