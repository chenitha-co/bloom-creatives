"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, LockKeyhole } from "lucide-react";
import { useMemo, useState } from "react";

const freeItems = [
  { title: "Event Creative", category: "Event", image: "/assets/posters/Party Poster.webp", note: "Event design resource" },
  { title: "CV Layout", category: "CV", image: "/assets/posters/Main Poster 04.webp", note: "Resume layout resource" },
  { title: "Project Presentation", category: "Project", image: "/assets/posters/Hindi Poster 02.png", note: "Project design resource" },
  { title: "Proposal Layout", category: "Proposal", image: "/assets/posters/Coffee Poster.webp", note: "Proposal layout resource" }
];
const categories = ["All", "Event", "CV", "Project", "Proposal"];

export default function StorePage() {
  const [category, setCategory] = useState("All");
  const visibleItems = useMemo(() => category === "All" ? freeItems : freeItems.filter(item => item.category === category), [category]);
  return <main className="inner-page store-page">
    <header className="site-header">
      <Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link>
      <Link className="header-cta" href="/#contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></Link>
    </header>
    <section className="section-wrap store-hero">
      <Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link>
      <p className="eyebrow">BLOOM CREATIVES — DIGITAL STORE</p>
      <h1>Useful things.<br/><span>Beautifully made.</span></h1>
      <p className="page-lead">Explore thoughtfully designed digital resources and templates made to help bring your ideas together.</p>
      <a className="store-scroll-link" href="#free-templates">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></a>
    </section>
    <section className="section-wrap store-section" id="free-templates">
      <div className="store-section-heading"><div><p className="eyebrow">01 — OPEN RESOURCES</p><h2>Free <span>templates.</span></h2></div><p>Browse the available resources<br/>by category.</p></div>
      <div className="store-categories" aria-label="Filter templates by category">
        {categories.map(item => <button key={item} type="button" className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="template-grid">
        {visibleItems.map((item, index) => <article className="template-card" key={item.title}>
          <div className="template-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 50vw"/></div>
          <div className="template-meta"><div><span>{item.category}</span><h3>{item.title}</h3><p>{item.note}</p></div><span>0{index + 1}</span></div>
          <p className="template-status"><Download size={14}/> RESOURCE DETAILS COMING SOON</p>
        </article>)}
      </div>
      <p className="price-note">Free resource previews are being prepared. Download links will appear here when each item is ready.</p>
    </section>
    <section className="section-wrap store-section premium-section" id="premium-templates">
      <div className="store-section-heading"><div><p className="eyebrow">02 — EXCLUSIVE COLLECTION</p><h2>Premium <span>templates.</span></h2></div><p>More considered layouts<br/>for your next big idea.</p></div>
      <article className="premium-card">
        <div className="premium-art"><div className="premium-art-inner"><span>BLOOM / DIGITAL</span><strong>PROPOSAL<br/><i>TEMPLATE</i></strong><small>MAKE YOUR NEXT IDEA CLEAR.</small></div></div>
        <div className="premium-copy"><p className="eyebrow">PREMIUM DIGITAL TEMPLATE</p><h3>Creative Proposal<br/><span>Canva Template.</span></h3><p>A polished proposal template designed to help present your ideas with clarity and confidence. Opens in Canva.</p><div className="premium-access"><span><LockKeyhole size={14}/> PREMIUM ACCESS</span><a href="https://canva.link/urp4bv3dgsulfxj" target="_blank" rel="noreferrer">VIEW TEMPLATE <ArrowUpRight size={16}/></a></div><p className="price-note">This is a premium template, not a free download. Price and purchase details are provided through the template access page.</p></div>
      </article>
    </section>
    <footer className="footer section-wrap"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br/><span>something.</span></h2><p className="footer-copy">Have a project, collaboration or creative idea? Tell me a little about it. Let&apos;s bring it to life with thoughtful design.</p><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18}/></Link><div className="footer-bottom"><span>© {new Date().getFullYear()} BLOOM CREATIVES</span><div><Link href="https://www.behance.net/chenithakodithu" target="_blank">BEHANCE</Link><Link href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank">UPWORK</Link><Link href="https://www.fiverr.com/s/qbjaReV" target="_blank">FIVERR</Link></div><span>DESIGNED WITH INTENTION.</span></div></footer>
  </main>;
}
