import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  { no: "01", title: "Brand identity & logo design", text: "Build a recognisable visual identity with logo design and a considered direction for your brand.", includes: "Logo design · Brand visuals · Identity direction" },
  { no: "02", title: "Posters & campaign visuals", text: "Create expressive visuals for events, music, promotions and campaigns that deserve to be noticed.", includes: "Posters · Event artwork · Campaign graphics" },
  { no: "03", title: "Social media design", text: "Keep your social presence consistent with clear, engaging visuals made for your platforms.", includes: "Stories · Posts · Social media graphics" },
  { no: "04", title: "Print & marketing design", text: "Communicate your message with polished layouts for both everyday and promotional use.", includes: "Flyers · Banners · Business cards · CVs" },
  { no: "05", title: "Web design & digital experiences", text: "Plan modern, responsive digital experiences with a focus on clarity, usability and visual detail.", includes: "Website layouts · UI design · Digital visuals" },
  { no: "06", title: "Clothing & merchandise graphics", text: "Give apparel and merchandise a distinct look through original graphics and visual direction.", includes: "Apparel graphics · Clothing brand visuals" }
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

export default function ServicesPage() {
  return <main className="inner-page">
    <header className="site-header">
      <Link className="brand" href="/" aria-label="BLOOM CREATIVES home"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42} priority/><span>BLOOM <i>CREATIVES</i></span></Link>
      <Navigation />
      <Link className="header-cta" href="/contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></Link>
    </header>
    <section className="section-wrap service-page">
      <p className="eyebrow">WHAT BLOOM CAN CREATE WITH YOU</p>
      <h1>Thoughtful work.<br/><span>Made with purpose.</span></h1>
      <p className="page-lead">From the first idea to the final visual, every project is shaped with care, clarity and attention to detail. Explore the creative services available for your next idea.</p>
      <div className="service-catalog">
        {services.map(service => <article className="service-entry" key={service.no}>
          <span>{service.no}</span>
          <div><h2>{service.title}</h2><p>{service.text}</p><small>{service.includes}</small></div>
          <ArrowUpRight size={19} aria-hidden="true"/>
        </article>)}
      </div>
      <div className="service-bottom">
        <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s shape<br/>your next idea.</h2></div>
        <div className="service-actions"><Link className="footer-cta" href="/pricing">EXPLORE PRICING <ArrowUpRight size={18}/></Link><Link className="text-link" href="/contact">TELL ME ABOUT YOUR PROJECT <ArrowUpRight size={16}/></Link></div>
      </div>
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
