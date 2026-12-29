import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  return <main className="inner-page">
    <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/gallery">VIEW WORK <ArrowUpRight size={15}/></Link></header>
    <section className="inner-hero section-wrap"><Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link><p className="eyebrow">ABOUT THE STUDIO</p><h1>Meet the<br/><span>designer.</span></h1>
      <div className="about-layout"><div className="about-portrait"><Image src="/assets/chenitha-portrait.png" alt="Chenitha Kodithuwakku" fill sizes="(max-width: 700px) 100vw, 42vw"/></div><div className="about-copy"><p className="eyebrow">CHENITHA KODITHUWAKKU</p><h2>Independent Graphic Designer<br/> & Digital Creator.</h2><p>I’m Chenitha, the creative mind behind BLOOM CREATIVES. I work across graphic design, visual identity and digital experiences, turning ideas into clear and memorable visuals.</p><p>My interests span graphic design, web development and UI/UX — bringing visual thinking and practical digital skills together.</p><Link className="text-link" href="/gallery">EXPLORE MY WORK <ArrowUpRight size={16}/></Link></div></div>
    </section>
    <footer className="footer section-wrap"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br/><span>something.</span></h2><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18}/></Link></footer>
  </main>;
}
