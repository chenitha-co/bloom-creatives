import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, Instagram, Globe } from "lucide-react";

const details=[
 {icon:Mail,label:"EMAIL",value:"bloom.creativesss@gmail.com",href:"mailto:bloom.creativesss@gmail.com"},
 {icon:Instagram,label:"INSTAGRAM",value:"@bloom.creativess",href:"https://www.instagram.com/bloom.creativess/"},
 {icon:Globe,label:"WORK & PORTFOLIO",value:"Explore selected projects",href:"/gallery"}
];
export default function ContactPage(){
 return <main className="inner-page">
  <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/pricing">VIEW PRICING <ArrowUpRight size={15}/></Link></header>
  <section className="section-wrap contact-page">
   <Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link>
   <p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p>
   <h1>Let&apos;s make<br/><span>something.</span></h1>
   <p className="page-lead">Tell me a little about what you have in mind. Whether it&apos;s a new identity, a visual project or a digital experience, I&apos;d love to hear about it.</p>
   <div className="contact-layout"><div className="contact-details">{details.map(item=><a className="contact-detail" href={item.href} key={item.label} target={item.href.startsWith("http")?"_blank":undefined} rel={item.href.startsWith("http")?"noreferrer":undefined}><item.icon size={19}/><div><span>{item.label}</span><strong>{item.value}</strong></div><ArrowUpRight size={17}/></a>)}</div>
    <div className="contact-note"><p className="eyebrow">A GOOD PLACE TO START</p><h2>Tell me about<br/>your idea.</h2><p>When you reach out, it helps to include a little about your project, what you are looking to create and any timeline you have in mind. I&apos;ll get back to you as soon as possible.</p><a className="footer-cta" href="mailto:bloom.creativesss@gmail.com?subject=New%20project%20enquiry">EMAIL YOUR PROJECT <ArrowUpRight size={18}/></a></div>
   </div>
  </section>
  <footer className="footer section-wrap"><p className="eyebrow">BLOOM CREATIVES</p><h2>Designing the<br/><span>next visual era.</span></h2><Link className="footer-cta" href="/gallery">EXPLORE THE WORK <ArrowUpRight size={18}/></Link></footer>
 </main>;
}
