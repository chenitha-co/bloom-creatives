import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const projects=[
 {title:"Lewis Hamilton",type:"Motorsport editorial poster",image:"/assets/posters/Lewis Hamilton 07.png"},
 {title:"Billie Eilish",type:"Music campaign artwork",image:"/assets/posters/Billie Eilish 04.webp"},
 {title:"The Last Sunset",type:"Creative poster design",image:"/assets/posters/hero-last-sunset.webp"},
 {title:"Spyre",type:"Brand identity design",image:"/assets/logos/Spyre Identity.jpg"},
 {title:"Tobaco",type:"Visual identity design",image:"/assets/logos/Tobaco Identity.jpg"},
 {title:"The Weeknd",type:"Music poster design",image:"/assets/posters/The Weeknd Design 03.webp"}
];
export default function GalleryPage(){
 return <main className="inner-page"><header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/#contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></Link></header>
 <section className="section-wrap gallery-page"><Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link><p className="eyebrow">A COLLECTION OF SELECTED PROJECTS</p><h1>Selected<br/><span>work.</span></h1><div className="gallery-grid">{projects.map((project,i)=><article className="gallery-card" key={project.title}><div className="gallery-image"><Image src={project.image} alt={project.title} fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="work-meta"><div><h2>{project.title}</h2><p>{project.type}</p></div><span>0{i+1}</span></div></article>)}</div></section>
 <footer className="footer section-wrap"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br/><span>something.</span></h2><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com">CONTACT US <ArrowUpRight size={18}/></Link></footer></main>;
}
