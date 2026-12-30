"use client";

import { useEffect } from "react";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { y: 70, opacity: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <nav className="nav"><a className="brand" href="#top">BLOOM<span>®</span></a><div className="nav-links"><a href="#work">Work</a><a href="#studio">Studio</a><a href="#contact">Contact <ArrowUpRight size={14}/></a></div><span className="availability"><i/> AVAILABLE FOR SELECT PROJECTS</span></nav>
      <section className="hero" id="top">
        <div className="hero-kicker hero-line"><Asterisk size={16}/> INDEPENDENT CREATIVE STUDIO · SRI LANKA / WORLDWIDE</div>
        <h1><span className="hero-line">MAKE</span><span className="hero-line outline">YOUR MARK<span className="dot">.</span></span></h1>
        <div className="hero-bottom"><p className="hero-line">We build distinctive identities and digital experiences for brands ready to move culture forward.</p><a className="round-link" href="#work" aria-label="Explore work"><ArrowDown/></a><span className="hero-index">CREATIVITY WITH INTENT<br/>EST. 2024 — 2026</span></div>
        <div className="hero-glow"/>
      </section>
      <section className="intro" id="studio" data-reveal><span className="eyebrow">01 / THE STUDIO</span><p>Good design gets noticed.<br/><em>Great design gets remembered.</em></p><span className="intro-note">Strategy, identity and digital craft — brought together to create work with a point of view.</span></section>
      <section className="work" id="work"><div className="section-head" data-reveal><span className="eyebrow">02 / SELECTED WORK</span><span>BUILT TO BE DISTINCTIVE ↘</span></div><div className="work-grid">
        <a className="work-card work-large" href="#contact" data-reveal><div className="work-image poster-one"/><div className="work-meta"><b>01 — BRAND IDENTITIES</b><span>Make it unmistakable ↗</span></div></a>
        <a className="work-card work-small" href="#contact" data-reveal><div className="work-image poster-two"/><div className="work-meta"><b>02 — VISUAL CAMPAIGNS</b><span>Make it impossible to ignore ↗</span></div></a>
      </div></section>
      <section className="manifesto" data-reveal><span className="eyebrow">03 / OUR APPROACH</span><h2>LESS NOISE.<br/><span>MORE MEANING.</span></h2><p>We turn ambitious ideas into clear, confident and memorable creative work.</p></section>
      <footer id="contact"><div className="footer-top"><span className="eyebrow">04 / HAVE A GOOD ONE IN MIND?</span><a href="mailto:hello@bloomcreatives.studio">LET’S TALK <ArrowUpRight/></a></div><div className="footer-bottom"><a className="brand" href="#top">BLOOM<span>®</span></a><span>BUILDING BRANDS. CREATING IMPACT.</span><span>© BLOOM CREATIVES 2026</span></div></footer>
    </main>
  );
}