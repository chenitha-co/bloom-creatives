import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";

export default function FeedbackPage(){
 return <main className="inner-page">
  <header className="site-header"><Link className="brand" href="/"><Image src="/assets/bloom-logo.svg" alt="BLOOM CREATIVES" width={42} height={42}/><span>BLOOM <i>CREATIVES</i></span></Link><Link className="header-cta" href="/contact">GET IN TOUCH <ArrowUpRight size={15}/></Link></header>
  <section className="section-wrap feedback-page">
   <Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link>
   <p className="eyebrow">WORDS FROM THE PEOPLE WE WORK WITH</p>
   <h1>Good work.<br/><span>Good connections.</span></h1>
   <div className="feedback-intro"><MessageCircle size={22}/><div><h2>Every project is a collaboration.</h2><p>Client feedback helps shape the way BLOOM CREATIVES grows. This space will feature approved feedback from people and brands we have had the pleasure of working with.</p></div></div>
   <div className="feedback-empty"><span>01 — CLIENT STORIES</span><h2>Thoughtful work deserves<br/>honest words.</h2><p>Client stories will appear here as they are shared and approved.</p></div>
   <div className="feedback-invite"><div><p className="eyebrow">WORKED WITH BLOOM?</p><h2>Share your<br/><span>experience.</span></h2><p>Your feedback is always appreciated. Send a message and it can be reviewed for publication.</p></div><Link className="footer-cta" href="mailto:bloom.creativesss@gmail.com?subject=BLOOM%20CREATIVES%20-%20Client%20Feedback">SHARE FEEDBACK <ArrowUpRight size={18}/></Link></div>
  </section>
  <footer className="footer section-wrap"><p className="eyebrow">LET&apos;S CREATE SOMETHING MEANINGFUL</p><h2>Have a project<br/><span>in mind?</span></h2><Link className="footer-cta" href="/contact">CONTACT BLOOM <ArrowUpRight size={18}/></Link></footer>
 </main>;
}
