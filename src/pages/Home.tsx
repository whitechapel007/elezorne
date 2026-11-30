import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Factory, Landmark, PackageCheck, ShoppingCart, UsersRound, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  ["01", "ERP implementation", "As an Odoo partner and Sage ERP implementation provider, configure business systems around your organisation’s workflows.", "Explore ERP services", "/erp-solutions"],
  ["02", "Business consulting", "Review processes, identify constraints and shape practical improvements or project plans.", "Improve how work flows", "/services"],
  ["03", "Cloud hosting", "Deploy and manage business applications in a hosting environment planned around your requirements.", "Discuss infrastructure", "/cloud-hosting"],
  ["04", "Software development", "Build applications, connect systems and automate defined workflows where standard tools fall short.", "Plan custom work", "/software-development"],
  ["05", "Commercial supply", "Source specified technology, office, industrial and general merchandise for your organisation.", "Talk through a requirement", "/general-merchandise"],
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
  ["RETAIL AND TRADING", "Coordinate point-of-sale, sales orders, stock, customer records and financial workflows."],
  ["CONSTRUCTION AND REAL ESTATE", "Track project activities, resources, procurement and cost information in agreed workflows."],
  ["OIL AND GAS", "Connect purchasing, inventory, finance and operational reporting for defined business needs."],
  ["HEALTHCARE AND HOSPITALITY", "Organise finance, purchasing, service operations and reporting workflows."],
  ["PROFESSIONAL AND PUBLIC SECTOR", "Support service delivery, projects, finance and operational information management."],
];

const deliveryStages = [
  ["01", "Understand", "Engage your organisation to understand processes, challenges and objectives."],
  ["02", "Analyse", "Assess systems, workflows and operational requirements to identify opportunities."],
  ["03", "Plan", "Define the solution, scope and delivery plan around your objectives."],
  ["04", "Implement", "Configure, develop, deploy or supply the agreed solution."],
  ["05", "Train and transition", "Equip relevant users and stakeholders to use the solution effectively."],
  ["06", "Support and improve", "Provide agreed assistance, maintenance and improvement services."],
];

export const Home = () => {
  const [activeModule, setActiveModule] = useState(0);
  const selected = modules[activeModule];

  return <div className="site-home">
    <section className="hero-shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><i /> TECHNOLOGY. SOLUTIONS. GROWTH.</div>
          <h1>Driving business growth through <em>technology.</em></h1>
          <p className="hero-lede">Elezorne Nigeria Limited helps businesses and organisations operate smarter, grow efficiently and achieve more through reliable technology solutions and strategic business services. From ERP implementation and cloud hosting to custom software and commercial supplies, we shape practical solutions around your needs.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/solutions">Explore our solutions <ArrowUpRight size={17}/></Link><Link className="text-link" to="/contact">Talk to our team <ArrowRight size={15}/></Link></div>
          <div className="hero-proof"><span className="proof-check"><CircleCheck size={17}/></span><span>Abuja-based<br/>working with organisations across Nigeria</span></div>
        </div>
        <div className="hero-art" role="img" aria-label="Business colleagues reviewing operational information">
          <div className="art-backdrop" />
          <div className="image-note"><span>ODOO PARTNER · SAGE ERP</span><b>Our expertise.<br/>Your business advantage.</b></div>
          <div className="metric-card"><span className="metric-icon"><ChartNoAxesCombined size={17}/></span><span className="metric-caption">CONNECTED WORKFLOWS</span><strong>One clearer view.</strong><small><i/> Information teams can use</small><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
          <div className="art-index">Configured around your organisation’s needs <ArrowUpRight size={14}/></div>
        </div>
      </div>
      <div className="hero-bottom"><span>ELEZORNE NIGERIA LIMITED</span><span className="hero-bottom-note">Technology, business solutions and commercial supply for organisations across Nigeria.</span></div>
    </section>

    <section className="home-introduction"><div><span className="point-num">YOUR BUSINESS AND TECHNOLOGY PARTNER</span><h2>Your trusted partner for business and <em>technology solutions.</em></h2></div><div><p>Every successful organisation needs the right systems, technology and resources to operate effectively. Elezorne combines technology expertise with a practical understanding of business operations to help improve efficiency, strengthen processes and support sustainable growth.</p><p>As an Odoo partner and provider of Sage ERP implementation services, we help you connect essential business functions. We also provide cloud hosting, custom software development and commercial supply services to address broader organisational needs.</p><Link className="under-link" to="/about">About Elezorne <ArrowRight size={15}/></Link></div></section>

    <section className="platform-section home-platform" id="platform">
      <div className="section-kicker">THE PLATFORM <span>CONNECTED BUSINESS SYSTEMS</span></div>
      <div className="platform-heading"><div><h2>Every department,<br/><em>one source of truth.</em></h2></div><p>Disconnected spreadsheets and apps can make it difficult to see what is happening across a business. Odoo and Sage connect functions through shared records and workflows. Select a business area to see how it can work with the rest of the organisation.</p></div>
      <div className="platform-layout"><div className="platform-core"><span>CONNECTED BUSINESS SYSTEM</span><strong>ODOO <i>·</i> SAGE</strong><p>{selected.desc}</p><div className="home-module-connected"><b>CONNECTED TO</b><span>{selected.connected}</span></div><Link className="under-link" to="/solutions">Explore ERP options <ArrowRight size={15}/></Link></div><div className="platform-modules" role="group" aria-label="Select a business module">{modules.map(({Icon,title},i)=><button type="button" aria-pressed={activeModule===i} className={activeModule===i?"home-module-tab active":"home-module-tab"} key={title} onClick={()=>setActiveModule(i)}><Icon/><span>0{i+1}</span><b>{title}</b></button>)}</div></div>
      <p className="platform-note">Module availability and configuration depend on the selected product, edition, licensing and agreed project scope.</p>
      <Link className="under-link" to="/contact?service=erp">Not sure which modules you need? Ask for a module discussion <ArrowRight size={15}/></Link>
    </section>

    <section className="home-industries"><div className="home-section-heading"><div><span className="point-num">INDUSTRIES</span><h2>Solutions shaped around<br/><em>your business context.</em></h2></div><p>Our ERP services are suitable for organisations across different sectors. We assess each organisation’s processes and objectives before recommending a product or scope.</p></div><div className="home-industry-grid">{industries.map(([title,desc],i)=><article key={title}><span>0{i+1} / INDUSTRY</span><h3>{title}</h3><p>{desc}</p></article>)}</div><p className="home-small-note">Sector fit depends on requirements, selected products and implementation scope.</p><Link className="under-link" to="/contact?service=erp">Discuss your industry requirements <ArrowRight size={15}/></Link></section>

    <section className="services-section home-services"><div className="section-kicker">OUR CORE SERVICES <span>INTEGRATED BUSINESS SOLUTIONS</span></div><div className="services-heading"><h2>Comprehensive solutions.<br/><em>One reliable partner.</em></h2><p>From ERP implementation and cloud hosting to custom software and commercial supply, our services address different parts of your organisation’s needs.</p></div><div className="service-list">{services.map(([num,title,desc,label,path])=><Link key={num} className="service-row" to={path}><span className="service-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="service-label">{label}<ArrowUpRight size={16}/></span></Link>)}</div><Link className="under-link" to="/services">See all services <ArrowRight size={15}/></Link></section>

    <section className="home-delivery"><div className="home-section-heading"><div><span className="point-num">OUR APPROACH</span><h2>From business challenges<br/>to <em>practical solutions.</em></h2></div><p>We follow a structured approach so every engagement is understood, planned and delivered with clear objectives and responsibilities.</p></div><div className="home-delivery-grid">{deliveryStages.map(([num,title,desc])=><article key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="home-delivery-links"><Link className="under-link" to="/solutions">View ERP solutions <ArrowRight size={15}/></Link><Link className="under-link" to="/training">Plan user training <ArrowRight size={15}/></Link></div></section>

    <section className="pricing-section" id="pricing"><div className="section-kicker">AFTER GO-LIVE <span>SUPPORT SCOPED TO YOUR TEAM</span></div><div className="pricing-heading"><div><h2>Care that keeps<br/><em>your system useful.</em></h2></div><p>Every implementation needs a clear path for questions, issue handling and improvement. Elezorne scopes the support arrangement with you, including channels, service windows, monthly allowance and response targets.</p></div><div className="care-plans"><article><span>FOR SMALLER TEAMS</span><h3>Essential</h3><p>Dependable help for teams that need a clear route to support.</p><ul><li>Email or agreed help-request channel</li><li>Coverage hours and monthly allowance defined in the proposal</li><li>Issue response targets agreed before support begins</li></ul></article><article className="care-featured"><span>FOR GROWING TEAMS</span><h3>Business</h3><p>Broader assistance for organisations that rely on their systems every day.</p><ul><li>Channels selected for your team</li><li>Extended coverage or larger monthly allowance can be scoped</li><li>Reviews and minor changes by agreement</li></ul></article><article><span>FOR COMPLEX OPERATIONS</span><h3>Premium</h3><p>A proactive arrangement for complex or business-critical environments.</p><ul><li>Named contact where included in scope</li><li>Priority handling and response targets agreed in writing</li><li>Scheduled reviews and planned enhancements</li></ul></article></div><div className="pricing-cta"><p>Support hours, response targets, service days, inclusions and fees are set out in a written proposal. No fixed price or response commitment is implied here.</p><Link className="button button-dark" to="/contact?service=support">Discuss a care plan <ArrowUpRight size={16}/></Link></div></section>

    <section className="home-training"><div><span className="point-num">PEOPLE MAKE THE SYSTEM WORK</span><h2>Prepare your team<br/>for <em>the new workflow.</em></h2><p>Role-based ERP training gives users time to practise tasks, checks and hand-offs before go-live. Build learning into the implementation plan.</p></div><Link className="button button-dark" to="/training">Explore ERP training <ArrowUpRight size={16}/></Link></section>

    <section className="closing-cta"><div><span className="section-kicker">START A CONVERSATION</span><h2>Tell us what you need<br/>to move <em>forward.</em></h2><p>We’ll help clarify the requirement and agree a practical next step.</p></div><Link to="/demo" className="button button-light">Book an ERP consultation <ArrowUpRight size={17}/></Link><CircleCheck className="cta-mark" size={110}/></section>
  </div>;
};
