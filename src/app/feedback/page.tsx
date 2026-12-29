import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FeedbackWall from "@/components/FeedbackWall";

export default function FeedbackPage() {
  return <main className="inner-page">
    <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/contact">GET IN TOUCH <ArrowUpRight size={15}/></Link></header>
    <section className="section-wrap feedback-page">
      <p className="eyebrow">WORDS FROM THE PEOPLE WE WORK WITH</p>
      <h1>Good work.<br/><span>Good connections.</span></h1>
      <p className="page-lead">Every project is a collaboration. Read approved client feedback or share your experience with BLOOM CREATIVES.</p>
      <FeedbackWall/>
    </section>
    <footer className="footer section-wrap"><p className="eyebrow">LET&apos;S CREATE SOMETHING MEANINGFUL</p><h2>Have a project<br/><span>in mind?</span></h2><Link className="footer-cta" href="/contact">CONTACT BLOOM <ArrowUpRight size={18}/></Link></footer>
  </main>;
}
