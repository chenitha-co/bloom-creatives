import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return <main className="inner-page">
    <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/pricing">VIEW PRICING <ArrowUpRight size={15}/></Link></header>
    <section className="section-wrap contact-page">
      <p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p>
      <h1>Let&apos;s make<br/><span>something.</span></h1>
      <p className="page-lead">Tell me a little about what you have in mind. Whether it&apos;s a new identity, a visual project or a digital experience, I&apos;d love to hear about it.</p>
      <div className="contact-layout">
        <ContactForm/>
        <aside className="contact-aside"><p className="eyebrow">PREFER EMAIL?</p><h2>Let&apos;s keep<br/><span>in touch.</span></h2><a href="mailto:bloom.creativesss@gmail.com"><Mail size={17}/> bloom.creativesss@gmail.com <ArrowUpRight size={15}/></a><a href="https://www.instagram.com/bloom.creativess/" target="_blank" rel="noreferrer"><Instagram size={17}/> @bloom.creativess <ArrowUpRight size={15}/></a><p>For project enquiries, include the service you are interested in and any deadline you have in mind.</p></aside>
      </div>
    </section>
    <footer className="footer section-wrap"><p className="eyebrow">BLOOM CREATIVES</p><h2>Designing the<br/><span>next visual era.</span></h2><Link className="footer-cta" href="/gallery">EXPLORE THE WORK <ArrowUpRight size={18}/></Link></footer>
  </main>;
}
