import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const prices=[
 {name:"Logo Design",detail:"A distinctive logo for your brand.",lkr:"LKR 3,000+",usd:"USD $10+"},
 {name:"Social Media Story",detail:"A designed story visual for your social platforms.",lkr:"LKR 1,500",usd:"USD $5"},
 {name:"Flyer Design",detail:"A clean and engaging promotional flyer.",lkr:"LKR 1,000",usd:"USD $4"},
 {name:"Poster Design",detail:"A creative poster for your event, campaign or idea.",lkr:"LKR 1,000",usd:"USD $4"},
 {name:"YouTube Thumbnail",detail:"A bold thumbnail designed to earn attention.",lkr:"LKR 2,500+",usd:"USD $8+"},
 {name:"Banner Design",detail:"A visual banner for digital or print use.",lkr:"LKR 1,500+",usd:"USD $5+"},
 {name:"CV Design",detail:"A polished, professional CV layout.",lkr:"LKR 1,000+",usd:"USD $4+"},
 {name:"Business Card (2 Sides)",detail:"A coordinated two-sided business card design.",lkr:"LKR 2,500+",usd:"USD $8+"},
 {name:"Clothing Brand Design",detail:"Visual direction and design for a clothing brand.",lkr:"LKR 10,000+",usd:"USD $33+"},
 {name:"Website Design",detail:"A modern website design shaped around your goals.",lkr:"LKR 9,000+",usd:"USD $30+"}
];

export default function PricingPage(){
 return <main className="inner-page">
  <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/services">OUR SERVICES <ArrowUpRight size={15}/></Link></header>
  <section className="section-wrap pricing-page"><Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link><p className="eyebrow">CLEAR STARTING POINTS. THOUGHTFUL DESIGN.</p><h1>Good design<br/><span>has value.</span></h1><p className="page-lead">A guide to starting prices for selected services. Final quotes may vary depending on the scope, detail and requirements of your project.</p>
   <div className="price-grid">{prices.map((p,i)=><article className="price-card" key={p.name}><span className="price-index">0{i+1}</span><h2>{p.name}</h2><p>{p.detail}</p><div className="price-values"><strong>{p.lkr}</strong><span>{p.usd}</span></div><Link href="mailto:bloom.creativesss@gmail.com?subject=Project%20enquiry" aria-label={`Enquire about ${p.name}`}>ENQUIRE <ArrowUpRight size={15}/></Link></article>)}</div>
   <p className="price-note">USD amounts are approximate reference prices. The final quotation is confirmed according to the project scope and applicable exchange rate.</p>
  </section>
  <footer className="footer section-wrap"><p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p><h2>Let&apos;s make<br/><span>something.</span></h2><p className="footer-copy">Tell me a little about it. Let&apos;s bring it to life with thoughtful design.</p><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18}/></Link></footer>
 </main>;
}
