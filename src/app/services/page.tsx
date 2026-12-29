import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const services = [
  { no:"01", title:"Brand identity & logo design", text:"Distinctive visual identities that give your brand a recognisable and consistent voice." },
  { no:"02", title:"Posters & campaign visuals", text:"Purposeful, expressive artwork for campaigns, events, music and personal projects." },
  { no:"03", title:"Social media design", text:"Cohesive social content that helps your brand communicate clearly and stand out." },
  { no:"04", title:"Print & marketing design", text:"Flyers, banners, business cards, CVs and other carefully crafted print materials." },
  { no:"05", title:"Web design & digital experiences", text:"Modern website layouts and digital experiences designed around clarity and usability." },
  { no:"06", title:"Clothing & merchandise graphics", text:"Original apparel graphics and visual direction for clothing and merchandise projects." }
];

export default function ServicesPage() {
 return <main className="inner-page">
  <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/pricing">VIEW PRICING <ArrowUpRight size={15}/></Link></header>
  <section className="section-wrap service-page"><Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link><p className="eyebrow">WHAT BLOOM CAN CREATE WITH YOU</p><h1>Thoughtful work.<br/><span>Made with purpose.</span></h1><p className="page-lead">From the first idea to the final visual, every project is shaped with care, clarity and attention to detail.</p>
   <div className="service-catalog">{services.map(s=><article className="service-entry" key={s.no}><span>{s.no}</span><div><h2>{s.title}</h2><p>{s.text}</p></div><ArrowUpRight size={19}/></article>)}</div>
   <div className="service-bottom"><div><p className="eyebrow">NOT SURE WHAT YOU NEED?</p><h2>Let&apos;s figure<br/>it out together.</h2></div><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">START A PROJECT <ArrowUpRight size={18}/></Link></div>
  </section>
  <footer className="footer section-wrap"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br/><span>something.</span></h2><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18}/></Link></footer>
 </main>;
}
