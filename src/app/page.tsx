import { PhotoImage as Image } from '@/components/photo-viewer';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { assets, results } from '@/data/site';
import { Motion } from '@/components/motion';
import { Action, SectionLabel } from '@/components/ui';
import { SponsorGrid } from '@/components/sponsors';

export default function Home() {
  return <main id="main"><Motion>
    <section className="hero">
      <div className="hero-photo" data-hero-image><Image src="/images/avira-2-hero.webp" alt="Team Maverick’s Avira 2.0 Formula Student car" fill preload sizes="100vw" zoomable={false} /></div>
      <div className="hero-shade" />
      <div className="hero-topline"><span>FORMULA STUDENT RACING TEAM</span></div>
      <div className="hero-content">
        <h1><span data-hero-line>ENGINEERED</span>{' '}<span data-hero-line>WITH <em>INTENT.</em></span></h1>
        <Link className="hero-cars-link" href="/cars">
          Explore our cars <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
    <section id="about" className="about section-pad"><div className="about-grid"><div><h2 data-reveal>MORE THAN<br />A RACE CAR.<br /><span className="muted">A MINDSET.</span></h2><div className="about-copy" data-reveal><p>We are Team Maverick. A Formula Student team from PVG’s College of Engineering and Technology, Pune.</p><p>Our classroom extends to the workshop and the track. Together, we design, build, and compete—turning engineering theory into a machine we can stand behind.</p><Action href="/about">Meet Team Maverick</Action></div></div><figure className="about-image" data-image-reveal><Image src={assets.team} alt="Team Maverick together at a Formula Student event" fill sizes="(max-width: 768px) 100vw, 50vw" /></figure></div></section>
    <section className="formula section-pad"><SectionLabel number="02">THE CHALLENGE</SectionLabel><div className="formula-grid"><h2 data-reveal>THE TRACK IS<br />OUR <em>PROVING<br />GROUND.</em></h2><div data-reveal><span className="eyebrow">THIS IS FORMULA STUDENT</span><p>Design it. Justify it. Build it.<br />Then prove it on the track.</p><div className="body-copy">Formula Student challenges university teams to develop a single-seat race car. Engineering design, cost, and business decisions face the same scrutiny as acceleration, handling, and endurance.</div><div className="formula-tags"><span>DESIGN</span><span>MANUFACTURE</span><span>VALIDATE</span><span>COMPETE</span></div></div></div></section>
    <section className="achievements section-pad"><div className="results-heading"><div><SectionLabel number="06">ON THE RECORD</SectionLabel><h2 data-reveal>THE WORK.<br /><span>THE RESULT.</span></h2></div><div><span className="eyebrow">SUPRA SAE INDIA / 2025</span><p>Avira 2.0. An all-India win.<br />A result earned together.</p><Action href="/achievements" light>View achievements</Action></div></div><div className="results-grid">{results.map(r => <div key={r.event} className={r.featured ? 'result featured' : 'result'} data-reveal><div>{r.rank}<sup>{r.suffix}</sup></div><span>{r.event}</span></div>)}</div><p className="source-note">Results as published by Team Maverick · SUPRA SAE India 2025</p></section>
    <section className="culture"><div className="culture-image"><Image src={assets.team} alt="The student engineers behind Team Maverick" zoomable={false} fill sizes="100vw" /><div /></div><div className="culture-content section-pad"><SectionLabel number="07">THE PEOPLE BEHIND THE MACHINE</SectionLabel><h2 data-reveal>BUILT BY US.<br /><em>BIGGER THAN US.</em></h2><p>A car is one chapter. The people, knowledge, and friendships carry on long after the chequered flag.</p><Action href="/team">Team & alumni</Action></div></section>
    <section className="partners section-pad"><div className="partners-heading"><div><SectionLabel number="08">SHARED AMBITION</SectionLabel><h2 data-reveal>BACKED BY<br /><span className="muted">BELIEF.</span></h2></div><div><p>To the partners who help turn our engineering ambition into reality: thank you.</p><Action href="/sponsors">Our partners</Action></div></div><SponsorGrid animated /><p className="source-note">Partners listed on the official Team Maverick website. Sponsorship tiers are not published.</p></section>
    <section className="recruitment section-pad"><div><SectionLabel number="09">YOUR NEXT CHAPTER</SectionLabel><h2 data-reveal>DON’T JUST<br />WATCH.<br /><em>BUILD.</em></h2></div><div className="recruitment-copy"><span className="eyebrow">BRING YOUR CURIOSITY.</span><p>The next idea. The next breakthrough. The next Maverick.</p><p className="body-copy">Find your place in the workshop. Explore our departments and take the first step through the team’s official application form.</p><Action href="/join" light>Join Team Maverick</Action><span className="recruitment-mark" aria-hidden="true">↗</span></div></section>
  </Motion></main>;
}
