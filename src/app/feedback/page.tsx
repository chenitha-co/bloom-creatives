import FeedbackWall from "@/components/FeedbackWall";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FeedbackWall from "@/components/FeedbackWall";

export default function FeedbackPage() {
  return <main className="inner-page">
    <SiteHeader/>
    <section className="section-wrap feedback-page">
      <p className="eyebrow">WORDS FROM THE PEOPLE WE WORK WITH</p>
      <h1>Good work.<br/><span>Good connections.</span></h1>
      <p className="page-lead">Every project is a collaboration. Read approved client feedback or share your experience with BLOOM CREATIVES.</p>
      <FeedbackWall/>
    </section>
    <SiteFooter/>
  </main>;
}
