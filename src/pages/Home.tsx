import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Factory, Landmark, PackageCheck, ShoppingCart, UsersRound, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  ["01", "ERP implementation", "Plan and configure Odoo or Sage around the workflows, teams and information your organisation needs.", "Explore ERP services"],
  ["02", "Business consulting", "Review processes, identify constraints and shape practical improvements or project plans.", "Improve how work flows"],
  ["03", "Cloud and IT infrastructure", "Scope cloud hosting, server resources, network configuration and infrastructure improvements.", "Discuss infrastructure"],
  ["04", "Development and integration", "Build applications, connect systems and automate defined workflows where standard tools fall short.", "Plan custom work"],
  ["05", "Outsourcing and business supply", "Scope agreed finance, HR or payroll operations, and source specified technology or business goods.", "Talk through a requirement"],
];

const modules = [
  { Icon: Landmark, title: "Finance", desc: "Manage core records, invoicing, payables, receivables, reconciliations and reporting in a connected workflow.", connected: "Sales · Procurement · Inventory · Payroll" },
  { Icon: ShoppingCart, title: "Sales and CRM", desc: "Keep customer enquiries, quotations, orders, follow-up and service activity visible to the people responsible.", connected: "Finance · Inventory · Fulfilment" },
  { Icon: PackageCheck, title: "Procurement and inventory", desc: "Coordinate purchasing, supplier records, receipts and stock movement, with clearer visibility of availability and replenishment.", connected: "Sales · Warehousing · Accounting" },
  { Icon: UsersRound, title: "HR and payroll", desc: "Support employee, HR and payroll processes using the features available in the chosen product and edition.", connected: "Finance · Reporting · Employee records" },
  { Icon: Factory, title: "Manufacturing and quality", desc: "Where applicable, coordinate production orders, materials, work steps and quality checks within the selected platform.", connected: "Inventory · Procurement · Costing" },
  { Icon: ChartNoAxesCombined, title: "Reporting and insight", desc: "Use agreed reports and dashboards to follow activity, exceptions and measures across the modules in scope.", connected: "Connected records across your system" },
];

const industries = [
  ["MANUFACTURING", "Plan materials, production and quality checks alongside purchasing and stock."],
  ["DISTRIBUTION AND WHOLESALE", "Connect customer orders, purchasing, warehouse activity and inventory visibility."],
  ["FINANCIAL AND PROFESSIONAL SERVICES", "Coordinate customer workflows, finance processes, projects and management reporting."],
  ["CONSTRUCTION AND PROJECTS", "Track project activities, resources, procurement and cost information in agreed workflows."],
];

const deliveryStages = [
  ["01", "Analysis", "Map current processes, information gaps and priorities."],
  ["02", "Planning", "Agree scope, roles, timeline, responsibilities and checkpoints."],
  ["03", "Implementation", "Configure the selected product and approved workflows."],
  ["04", "Data migration", "Prepare and validate the records included in the project."],
  ["05", "Training", "Prepare users for tasks, controls and hand-offs in their roles."],
  ["06", "Go-live", "Coordinate readiness, cutover and issue ownership."],
  ["07", "Care", "Agree support and improvement priorities after launch."],
];

export const Home = () => {
  const [activeModule, setActiveModule] = useState(0);
  const [staffCount, setStaffCount] = useState(0);
  const [weeklyReentryHours, setWeeklyReentryHours] = useState(0);
  const [hourlyCost, setHourlyCost] = useState(0);
  const selected = modules[activeModule];
  const annualReentryEstimate = staffCount * weeklyReentryHours * hourlyCost * 48;
  const formattedEstimate = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(annualReentryEstimate);

  return <div className="site-home">
    <section className="hero-shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><i /> BUSINESS SYSTEMS &amp; OPERATIONAL IMPROVEMENT</div>
          <h1>One connected system<br/>for <em>better business.</em></h1>
          <p className="hero-lede">Elezorne designs, implements and supports Odoo and Sage business systems for growing organisations in Nigeria, connecting finance, operations and people around workflows that fit the way you work.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/demo">Book an ERP consultation <ArrowUpRight size={17}/></Link><Link className="text-link" to="/solutions">Explore solutions <ArrowRight size={15}/></Link></div>
          <div className="hero-proof"><span className="proof-check"><CircleCheck size={17}/></span><span>Abuja-based<br/>working with organisations across Nigeria</span></div>
        </div>
        <div className="hero-art" role="img" aria-label="Business colleagues reviewing operational information">
          <div className="art-backdrop" />
          <div className="image-note"><span>ODOO · SAGE · BUSINESS OPERATIONS</span><b>Bring the work<br/>into focus.</b></div>
          <div className="metric-card"><span className="metric-icon"><ChartNoAxesCombined size={17}/></span><span className="metric-caption">CONNECTED WORKFLOWS</span><strong>One clearer view.</strong><small><i/> Information teams can use</small><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
          <div className="art-index">Configured around your organisation’s needs <ArrowUpRight size={14}/></div>
        </div>
      </div>
      <div className="hero-bottom"><span>BUSINESS SYSTEMS<br/>&amp; OPERATIONS SUPPORT</span><span className="hero-bottom-note">ERP implementation, consulting, infrastructure, development, training and ongoing care.</span></div>
    </section>

    <section className="platform-section home-platform" id="platform">
      <div className="section-kicker">THE PLATFORM <span>CONNECTED BUSINESS SYSTEMS</span></div>
      <div className="platform-heading"><div><h2>Every department,<br/><em>one source of truth.</em></h2></div><p>Disconnected spreadsheets and apps can make it difficult to see what is happening across a business. Odoo and Sage connect functions through shared records and workflows. Select a business area to see how it can work with the rest of the organisation.</p></div>
      <div className="platform-layout"><div className="platform-core"><span>CONNECTED BUSINESS SYSTEM</span><strong>ODOO <i>·</i> SAGE</strong><p>{selected.desc}</p><div className="home-module-connected"><b>CONNECTED TO</b><span>{selected.connected}</span></div><Link className="under-link" to="/solutions">Explore ERP options <ArrowRight size={15}/></Link></div><div className="platform-modules" role="group" aria-label="Select a business module">{modules.map(({Icon,title},i)=><button type="button" aria-pressed={activeModule===i} className={activeModule===i?"home-module-tab active":"home-module-tab"} key={title} onClick={()=>setActiveModule(i)}><Icon/><span>0{i+1}</span><b>{title}</b></button>)}</div></div>
      <p className="platform-note">Module availability and configuration depend on the selected product, edition, licensing and agreed project scope.</p>
      <Link className="under-link" to="/contact?service=erp">Not sure which modules you need? Ask for a module discussion <ArrowRight size={15}/></Link>
    </section>

    <section className="home-calculator"><div><span className="point-num">FIND THE OPPORTUNITY</span><h2>What might repeated data entry be <em>costing in time?</em></h2><p>Enter your own estimates. This simple model counts only the time spent re-keying data between systems, over 48 working weeks.</p></div><div className="home-calculator-panel"><label>People re-entering data<input type="number" min="0" value={staffCount} onChange={(event)=>setStaffCount(Math.max(0,Number(event.target.value)))} /></label><label>Hours each week<input type="number" min="0" step="0.5" value={weeklyReentryHours} onChange={(event)=>setWeeklyReentryHours(Math.max(0,Number(event.target.value)))} /></label><label>Estimated cost per staff hour<input type="number" min="0" step="100" value={hourlyCost} onChange={(event)=>setHourlyCost(Math.max(0,Number(event.target.value)))} /></label><div className="home-calculator-result"><span>ESTIMATED ANNUAL COST OF RE-ENTRY TIME</span><strong>{formattedEstimate}</strong><small>{(staffCount*weeklyReentryHours*48).toLocaleString("en-NG")} staff hours / year · based on your inputs</small></div><p>This is an estimate of time cost, not a guaranteed saving. Process review is needed to confirm what can be reduced or automated.</p><Link className="under-link" to="/contact?service=consulting">Discuss your estimate <ArrowRight size={15}/></Link></div></section>

    <section className="home-industries"><div className="home-section-heading"><div><span className="point-num">INDUSTRIES</span><h2>Configured for how<br/>your sector <em>really works.</em></h2></div><p>Different industries have different controls, hand-offs and operating priorities. We start with your processes and configure the selected system around the requirements in scope.</p></div><div className="home-industry-grid">{industries.map(([title,desc],i)=><article key={title}><span>0{i+1} / SECTOR CONTEXT</span><h3>{title}</h3><p>{desc}</p></article>)}</div><p className="home-small-note">These examples describe workflows that may be addressed; they are not a claim of sector-specific client results.</p><Link className="under-link" to="/contact?service=erp">Discuss your industry requirements <ArrowRight size={15}/></Link></section>

    <section className="services-section home-services"><div className="section-kicker">WHAT WE DO <span>BUSINESS + TECHNOLOGY</span></div><div className="services-heading"><h2>Solutions that fit.<br/><em>Progress you can see.</em></h2><p>Balance expected benefits with delivery risks, available resources and the realities of your existing systems. Elezorne can support one focused need or a wider change programme.</p></div><div className="service-list">{services.map(([num,title,desc,label])=><Link key={num} className="service-row" to="/services"><span className="service-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="service-label">{label}<ArrowUpRight size={16}/></span></Link>)}</div><Link className="under-link" to="/services">See all services <ArrowRight size={15}/></Link></section>

    <section className="home-delivery"><div className="home-section-heading"><div><span className="point-num">THE ELEZORNE DELIVERY APPROACH</span><h2>Seven stages from<br/>first workshop to <em>long-term care.</em></h2></div><p>A structured process helps teams understand the work, agree priorities and prepare for change. Activities and deliverables are tailored to the project scope.</p></div><div className="home-delivery-grid">{deliveryStages.map(([num,title,desc])=><article key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="home-delivery-links"><Link className="under-link" to="/solutions">View the implementation approach <ArrowRight size={15}/></Link><Link className="under-link" to="/training">Plan user training <ArrowRight size={15}/></Link></div></section>

    <section className="pricing-section" id="pricing"><div className="section-kicker">AFTER GO-LIVE <span>SUPPORT SCOPED TO YOUR TEAM</span></div><div className="pricing-heading"><div><h2>Care that keeps<br/><em>your system useful.</em></h2></div><p>Every implementation needs a clear path for questions, issue handling and improvement. Elezorne scopes the support arrangement with you, including channels, service windows, monthly allowance and response targets.</p></div><div className="care-plans"><article><span>FOR SMALLER TEAMS</span><h3>Essential</h3><p>Dependable help for teams that need a clear route to support.</p><ul><li>Email or agreed help-request channel</li><li>Coverage hours and monthly allowance defined in the proposal</li><li>Issue response targets agreed before support begins</li></ul></article><article className="care-featured"><span>FOR GROWING TEAMS</span><h3>Business</h3><p>Broader assistance for organisations that rely on their systems every day.</p><ul><li>Channels selected for your team</li><li>Extended coverage or larger monthly allowance can be scoped</li><li>Reviews and minor changes by agreement</li></ul></article><article><span>FOR COMPLEX OPERATIONS</span><h3>Premium</h3><p>A proactive arrangement for complex or business-critical environments.</p><ul><li>Named contact where included in scope</li><li>Priority handling and response targets agreed in writing</li><li>Scheduled reviews and planned enhancements</li></ul></article></div><div className="pricing-cta"><p>Support hours, response targets, service days, inclusions and fees are set out in a written proposal. No fixed price or response commitment is implied here.</p><Link className="button button-dark" to="/contact?service=support">Discuss a care plan <ArrowUpRight size={16}/></Link></div></section>

    <section className="home-training"><div><span className="point-num">PEOPLE MAKE THE SYSTEM WORK</span><h2>Prepare your team<br/>for <em>the new workflow.</em></h2><p>Role-based ERP training gives users time to practise tasks, checks and hand-offs before go-live. Build learning into the implementation plan.</p></div><Link className="button button-dark" to="/training">Explore ERP training <ArrowUpRight size={16}/></Link></section>

    <section className="closing-cta"><div><span className="section-kicker">START A CONVERSATION</span><h2>Tell us what you need<br/>to move <em>forward.</em></h2><p>We’ll help clarify the requirement and agree a practical next step.</p></div><Link to="/demo" className="button button-light">Book an ERP consultation <ArrowUpRight size={17}/></Link><CircleCheck className="cta-mark" size={110}/></section>
  </div>;
};
