import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const work = [
  { title: "Lewis Hamilton", type: "Motorsport editorial", image: "/assets/posters/Lewis Hamilton 07.png", className: "work-large" },
  { title: "Billie Eilish", type: "Music campaign artwork", image: "/assets/posters/Billie Eilish 04.webp", className: "" },
  { title: "The Last Sunset", type: "Creative poster design", image: "/assets/posters/hero-last-sunset.webp", className: "" }
];

export default function Home() {
  return (
    <main>
      <SiteHeader/>
      <section className="hero">
        <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT CREATIVE STUDIO · EST. BLOOM</div>
        <h1>Designing the<br /><span>next visual era.</span></h1>
        <div className="hero-bottom">
          <p>Thoughtful design. Distinctive identities.<br />Visual stories made to leave a mark.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={24} /></a>
          <span className="hero-index">01 / 04 — CREATIVE DIRECTION</span>
        </div>
        <div className="hero-fan" aria-label="Selected BLOOM CREATIVES poster artwork">
          <div className="hero-fan-card fan-left"><Image src="/assets/posters/Billie Eilish 04.webp" alt="Billie Eilish poster artwork" fill sizes="(max-width: 800px) 34vw, 18vw" priority /></div>
          <div className="hero-fan-card fan-middle"><Image src="/assets/posters/hero-last-sunset.webp" alt="The Last Sunset creative poster" fill sizes="(max-width: 800px) 38vw, 20vw" priority /></div>
          <div className="hero-fan-card fan-right"><Image src="/assets/posters/The Weeknd Design 03.webp" alt="The Weeknd poster artwork" fill sizes="(max-width: 800px) 34vw, 18vw" priority /></div>
        </div>
      </section>
      <div className="studio-marquee" aria-label="BLOOM CREATIVES services"><div className="studio-marquee-track"><span>VISUAL IDENTITY</span><i>✳</i><span>CREATIVE DIRECTION</span><i>✳</i><span>DIGITAL EXPERIENCES</span><i>✳</i><span>VISUAL IDENTITY</span><i>✳</i><span>CREATIVE DIRECTION</span><i>✳</i><span>DIGITAL EXPERIENCES</span><i>✳</i></div></div>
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
      <SiteFooter/>
    </main>
  );
}
