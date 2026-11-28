import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Landmark, MoveUpRight, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  ["01", "Operational diagnostics", "See where time, capital and capacity are being lost across critical workflows.", "Scan bottlenecks"],
  ["02", "Process redesign", "Build clear, measurable operating models that make better work the default.", "Redesign processes"],
  ["03", "Performance intelligence", "Turn fragmented operational data into decisions teams can act on.", "Make data useful"],
];

export const Home = () => <div className="site-home">
  <section className="hero-shell">
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><i /> OPERATIONAL INTELLIGENCE FOR FINANCE</div>
        <h1>Find the friction.<br/><em>Move forward.</em></h1>
        <p className="hero-lede">We help financial institutions uncover operational bottlenecks and turn them into measurable, lasting performance.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/contact">Explore your operations <ArrowUpRight size={17}/></Link><a className="text-link" href="#approach">Discover our approach <ArrowDown size={15}/></a></div>
        <div className="hero-proof"><div className="proof-avatars"><b>JM</b><b>AK</b><b>SR</b></div><span>Trusted by teams building<br/>better financial operations</span><span className="proof-stars">★★★★★</span></div>
      </div>
      <div className="hero-art" aria-label="Financial operations analytics dashboard">
        <div className="art-backdrop" />
        <div className="image-note"><span>FIELD NOTES / 01</span><b>Clarity creates<br/>momentum.</b></div>
        <div className="metric-card"><span className="metric-icon"><ChartNoAxesCombined size={17}/></span><span className="metric-caption">PROCESS EFFICIENCY</span><strong>+32.8%</strong><small><i/> improvement this quarter</small><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
        <div className="art-index">A clearer view of what moves business forward <ArrowUpRight size={14}/></div>
      </div>
    </div>
    <div className="hero-bottom"><span>BUILT FOR COMPLEX OPERATIONS</span><div className="client-logos"><b>northstar<span>®</span></b><b>monument</b><b>aperture<span> bank</span></b><b>evergreen</b></div></div>
  </section>

  <section className="intro-section" id="approach"><div className="section-kicker">THE CASE FOR CLARITY <span>01 — 03</span></div><div className="intro-grid"><h2>Better operations<br/>start with <em>better questions.</em></h2><div><p>Hidden friction adds up: slower decisions, rising costs and experiences that fall short. Detectra helps you see the whole picture, find what matters, and make progress with confidence.</p><Link className="under-link" to="/about">Get to know Detectra <ArrowUpRight size={16}/></Link></div></div>
    <div className="feature-strip"><div className="feature-main"><div className="feature-top"><span>THE DETECTRA METHOD</span><MoveUpRight size={19}/></div><h3>Make complexity<br/>work for you.</h3><p>We combine rigorous analysis with the experience to turn insight into action.</p><Link to="/services" className="round-link"><ArrowRight size={18}/></Link></div><div className="feature-point"><span className="line-icon"><Workflow/></span><span className="point-num">01 / SEE</span><h3>Map the reality</h3><p>Understand how work really moves across your business.</p></div><div className="feature-point"><span className="line-icon"><Landmark/></span><span className="point-num">02 / SOLVE</span><h3>Target the constraint</h3><p>Focus effort where it unlocks the greatest performance.</p></div><div className="feature-point"><span className="line-icon"><ShieldCheck/></span><span className="point-num">03 / SUSTAIN</span><h3>Make change stick</h3><p>Equip teams with tools and measures to keep improving.</p></div></div>
  </section>

  <section className="services-section"><div className="section-kicker">WHAT WE DO <span>02 — 03</span></div><div className="services-heading"><h2>Less friction.<br/><em>More possibility.</em></h2><p>From first diagnosis to lasting change, we give financial operations the clarity and structure to perform at their best.</p></div><div className="service-list">{services.map(([num,title,desc,label])=><Link key={num} className="service-row" to="/services"><span className="service-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="service-label">{label}<ArrowUpRight size={16}/></span></Link>)}</div><Link className="under-link" to="/services">See all capabilities <ArrowRight size={15}/></Link></section>

  <section className="case-section"><div className="case-photo"><div className="case-tag">CASE STUDY / BANKING</div><div className="case-stat"><strong>41%</strong><span>faster loan<br/>decisioning</span></div></div><div className="case-copy"><div className="section-kicker">PROGRESS, IN PRACTICE <span>03 — 03</span></div><h2>Making every<br/>decision <em>count.</em></h2><p>A regional bank set out to make lending simpler for customers and teams. Together, we found the handoffs holding things back and redesigned the journey from application to approval.</p><div className="case-results"><span><b>−41%</b> decision time</span><span><b>+28%</b> team capacity</span></div><Link className="button button-dark" to="/projects">Read the case study <ArrowUpRight size={16}/></Link></div></section>

  <section className="closing-cta"><div><span className="section-kicker">A BETTER VIEW STARTS HERE</span><h2>Ready to see what<br/><em>you could unlock?</em></h2></div><Link to="/contact" className="button button-light">Start a conversation <ArrowUpRight size={17}/></Link><CircleCheck className="cta-mark" size={110}/></section>
</div>;
