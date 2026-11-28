import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Landmark, MoveUpRight, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  ["01", "Map the process", "Build a shared view of how work moves across people, decisions and systems.", "Understand the work"],
  ["02", "Find the friction", "Identify where delay, duplication or unclear handoffs affect performance.", "Explore the process"],
  ["03", "Prioritize improvement", "Focus on practical changes that support the organization's goals.", "Plan next steps"],
];

export const Home = () => <div className="site-home">
  <section className="hero-shell">
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><i /> OPERATIONAL INTELLIGENCE FOR FINANCE</div>
        <h1>Find the friction.<br/><em>Move forward.</em></h1>
        <p className="hero-lede">We help financial institutions uncover operational bottlenecks and turn them into measurable, lasting performance.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/contact">Explore your operations <ArrowUpRight size={17}/></Link><a className="text-link" href="#approach">Discover our approach <ArrowDown size={15}/></a></div>
        <div className="hero-proof"><span className="proof-check"><CircleCheck size={17}/></span><span>Built for complex, regulated<br/>financial operations</span></div>
      </div>
      <div className="hero-art" aria-label="Financial operations analytics dashboard">
        <div className="art-backdrop" />
        <div className="image-note"><span>FIELD NOTES / 01</span><b>Clarity creates<br/>momentum.</b></div>
        <div className="metric-card"><span className="metric-icon"><ChartNoAxesCombined size={17}/></span><span className="metric-caption">OPERATIONAL VISIBILITY</span><strong>See the work.</strong><small><i/> Understand every handoff</small><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
        <div className="art-index">A clearer view of what moves business forward <ArrowUpRight size={14}/></div>
      </div>
    </div>
    <div className="hero-bottom"><span>PROCESS OPTIMIZATION<br/>FOR FINANCIAL SERVICES</span><span className="hero-bottom-note">Practical insight for teams responsible for getting important work done.</span></div>
  </section>

  <section className="trust-section" aria-label="Financial institutions served">
    <div className="trust-copy"><span className="trust-overline">BUILT ON TRUST</span><h2>Trusted by <em>15+</em><br/>Financial Institutions</h2><p>Supporting banks and finance organizations in optimizing operational performance.</p></div>
    <div className="trust-marquee" aria-label="Supporting organizations across banking, lending, payments and financial services"><div className="marquee-track">
      {[0,1].map((copy)=><div className="marquee-group" key={copy} aria-hidden={copy === 1}><span>Retail banking</span><i>✳</i><span>Commercial banking</span><i>✳</i><span>Consumer finance</span><i>✳</i><span>Payments</span><i>✳</i><span>Capital markets</span><i>✳</i><span>Retail banking</span><i>✳</i><span>Commercial banking</span><i>✳</i><span>Consumer finance</span><i>✳</i><span>Payments</span><i>✳</i><span>Capital markets</span><i>✳</i></div>)}
    </div></div>
  </section>

  <section className="stats-section" aria-label="Elezorne operational insights">
    <div className="stats-heading"><span className="point-num">DATA ANALYZED</span><p>Clear signals for confident decisions.</p></div>
    <div className="stat-card-grid">
      <motion.div className="stat-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.55}}><strong>99<span>%</span></strong><span>Insight Accuracy</span></motion.div>
      <motion.div className="stat-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.55,delay:.12}}><strong>20<span>+</span></strong><span>Institutions Served</span></motion.div>
    </div>
  </section>

  <section className="intro-section" id="approach"><div className="section-kicker">THE CASE FOR CLARITY <span>01 — 03</span></div><div className="intro-grid"><h2>Better operations<br/>start with <em>better questions.</em></h2><div><p>Hidden friction adds up: slower decisions, rising costs and experiences that fall short. Elezorne helps you see the whole picture, find what matters, and make progress with confidence.</p><Link className="under-link" to="/about">Get to know Elezorne <ArrowUpRight size={16}/></Link></div></div>
    <div className="feature-strip"><div className="feature-main"><div className="feature-top"><span>THE ELEZORNE METHOD</span><MoveUpRight size={19}/></div><h3>Make complexity<br/>work for you.</h3><p>We combine rigorous analysis with the experience to turn insight into action.</p><Link to="/services" className="round-link"><ArrowRight size={18}/></Link></div><div className="feature-point"><span className="line-icon"><Workflow/></span><span className="point-num">01 / SEE</span><h3>Map the reality</h3><p>Understand how work really moves across your business.</p></div><div className="feature-point"><span className="line-icon"><Landmark/></span><span className="point-num">02 / SOLVE</span><h3>Target the constraint</h3><p>Focus effort where it unlocks the greatest performance.</p></div><div className="feature-point"><span className="line-icon"><ShieldCheck/></span><span className="point-num">03 / SUSTAIN</span><h3>Make change stick</h3><p>Equip teams with tools and measures to keep improving.</p></div></div>
  </section>

  <section className="services-section"><div className="section-kicker">WHAT WE DO <span>02 — 03</span></div><div className="services-heading"><h2>Less friction.<br/><em>More possibility.</em></h2><p>From first diagnosis to lasting change, we give financial operations the clarity and structure to perform at their best.</p></div><div className="service-list">{services.map(([num,title,desc,label])=><Link key={num} className="service-row" to="/services"><span className="service-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="service-label">{label}<ArrowUpRight size={16}/></span></Link>)}</div><Link className="under-link" to="/services">See all capabilities <ArrowRight size={15}/></Link></section>

  <section className="case-section"><div className="case-photo"><div className="case-tag">OUR FOCUS / LENDING OPERATIONS</div><div className="case-stat"><strong>End to end</strong><span>from application<br/>to decision</span></div></div><div className="case-copy"><div className="section-kicker">A CLEARER VIEW OF THE WORK <span>03 — 03</span></div><h2>Make each<br/>handoff <em>count.</em></h2><p>Lending journeys bring together customers, teams, decisions and controls. We help organizations map the work as it happens, identify friction points and prioritize improvements around their goals.</p><Link className="button button-dark" to="/projects">Explore project work <ArrowUpRight size={16}/></Link></div></section>

  <section className="why-section"><div className="why-visual"><div className="why-image-caption">FINANCIAL OPERATIONS<br/>PROCESS INTELLIGENCE</div><div className="why-orbit"><span/><span/><span/><b>E</b></div></div><div className="why-copy"><span className="section-kicker">WHY CHOOSE US <span>BUILT FOR FINANCE</span></span><h2>Make better decisions<br/>with <em>a clearer view.</em></h2><p>Data-driven insights built for financial operations to identify bottlenecks, reduce risk, and improve performance.</p><div className="why-points"><div><CircleCheck/><span>Data-Driven Accuracy</span></div><div><CircleCheck/><span>Actionable Insights</span></div><div><CircleCheck/><span>Real-Time Visibility</span></div></div><Link className="under-link" to="/about">How we work <ArrowUpRight size={16}/></Link></div></section>

  <section className="journal-section"><div className="section-kicker">OUR JOURNAL <span>IDEAS FOR BETTER OPERATIONS</span></div><div className="journal-heading"><h2>Latest <em>insights.</em></h2><Link className="under-link" to="/blog">Visit our journal <ArrowRight size={15}/></Link></div><div className="journal-grid"><Link className="journal-card" to="/blog/1"><div className="journal-image journal-image-loan"><span>BANKING / OPERATIONS</span></div><div className="journal-card-copy"><span className="journal-date">SEPTEMBER 17, 2025</span><h3>Loan Processing Times Under Industry Scrutiny</h3><p>Growing customer expectations push banks to optimize loan pipelines...</p><span className="journal-read">Detail Blog <ArrowUpRight size={15}/></span></div></Link><Link className="journal-card" to="/blog/2"><div className="journal-image journal-image-risk"><span>RISK / VISIBILITY</span></div><div className="journal-card-copy"><span className="journal-date">OPERATIONAL RISK</span><h3>Operational Risk Increases Without Process Visibility</h3><p>Limited real-time visibility across financial operations is driving higher operational and compliance risks.</p><span className="journal-read">Detail Blog <ArrowUpRight size={15}/></span></div></Link></div></section>

  <section className="closing-cta"><div><span className="section-kicker">CONTACT US</span><h2>Start identifying bottlenecks<br/>and improve <em>efficiency.</em></h2><p>Across your financial operations.</p></div><Link to="/demo" className="button button-light">Book a discussion <ArrowUpRight size={17}/></Link><CircleCheck className="cta-mark" size={110}/></section>
</div>;
