import { useState } from "react";
import { ArrowRight, ArrowUpRight, Boxes, Briefcase, Building, CalendarDays, ChartNoAxesCombined, CircleCheck, ClipboardList, Cloud, Code, Factory, Fuel, GraduationCap, HeartPulse, Landmark, LifeBuoy, PackageCheck, Search, Settings, ShoppingCart, Store, Truck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import erpImage from "../assets/erp-image.jpeg";
import mastaLogo from "../assets/masta-services.jpeg";
import rayzoneLogo from "../assets/rayzone.jpeg";
import wendyLogo from "../assets/wendy.jpeg";

const services = [
  { Icon: Boxes, num: "01", title: "ERP implementation", desc: "As an Odoo partner and Sage ERP implementation provider, configure business systems around your organisation’s workflows.", label: "Explore ERP services", path: "/erp-solutions" },
  { Icon: Briefcase, num: "02", title: "Business consulting", desc: "Review processes, identify constraints and shape practical improvements or project plans.", label: "Improve how work flows", path: "/services" },
  { Icon: Cloud, num: "03", title: "Cloud hosting", desc: "Deploy and manage business applications in a hosting environment planned around your requirements.", label: "Discuss infrastructure", path: "/cloud-hosting" },
  { Icon: Code, num: "04", title: "Software development", desc: "Build applications, connect systems and automate defined workflows where standard tools fall short.", label: "Plan custom work", path: "/software-development" },
  { Icon: PackageCheck, num: "05", title: "Commercial supply", desc: "Source specified technology, office, industrial and general merchandise for your organisation.", label: "Talk through a requirement", path: "/general-merchandise" },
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
  { Icon: Factory, title: "MANUFACTURING", desc: "Plan materials, production and quality checks alongside purchasing and stock." },
  { Icon: Truck, title: "DISTRIBUTION AND WHOLESALE", desc: "Connect customer orders, purchasing, warehouse activity and inventory visibility." },
  { Icon: Store, title: "RETAIL AND TRADING", desc: "Coordinate point-of-sale, sales orders, stock, customer records and financial workflows." },
  { Icon: Building, title: "CONSTRUCTION AND REAL ESTATE", desc: "Track project activities, resources, procurement and cost information in agreed workflows." },
  { Icon: Fuel, title: "OIL AND GAS", desc: "Connect purchasing, inventory, finance and operational reporting for defined business needs." },
  { Icon: HeartPulse, title: "HEALTHCARE AND HOSPITALITY", desc: "Organise finance, purchasing, service operations and reporting workflows." },
  { Icon: Landmark, title: "PROFESSIONAL AND PUBLIC SECTOR", desc: "Support service delivery, projects, finance and operational information management." },
];

const deliveryStages = [
  { Icon: Search, num: "01", title: "Understand", desc: "Engage your organisation to understand processes, challenges and objectives." },
  { Icon: ClipboardList, num: "02", title: "Analyse", desc: "Assess systems, workflows and operational requirements to identify opportunities." },
  { Icon: CalendarDays, num: "03", title: "Plan", desc: "Define the solution, scope and delivery plan around your objectives." },
  { Icon: Settings, num: "04", title: "Implement", desc: "Configure, develop, deploy or supply the agreed solution." },
  { Icon: GraduationCap, num: "05", title: "Train and transition", desc: "Equip relevant users and stakeholders to use the solution effectively." },
  { Icon: LifeBuoy, num: "06", title: "Support and improve", desc: "Provide agreed assistance, maintenance and improvement services." },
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
        <figure className="hero-art hero-erp-art"><img src={erpImage} alt="Odoo business applications for HR, sales, projects, CRM, inventory, accounting, ecommerce, purchasing, manufacturing and websites"/><figcaption>ODOO BUSINESS APPLICATIONS</figcaption></figure>
      </div>
      <div className="hero-bottom"><span>ELEZORNE NIGERIA LIMITED</span><span className="hero-bottom-note">Technology, business solutions and commercial supply for organisations across Nigeria.</span></div>
    </section>

    <section className="home-introduction"><div><span className="point-num">YOUR BUSINESS AND TECHNOLOGY PARTNER</span><h2>Your trusted partner for business and <em>technology solutions.</em></h2></div><div><p>Every successful organisation needs the right systems, technology and resources to operate effectively. Elezorne combines technology expertise with a practical understanding of business operations to help improve efficiency, strengthen processes and support sustainable growth.</p><p>As an Odoo partner and provider of Sage ERP implementation services, we help you connect essential business functions. We also provide cloud hosting, custom software development and commercial supply services to address broader organisational needs.</p><Link className="under-link" to="/about">About Elezorne <ArrowRight size={15}/></Link></div></section>

    <section className="client-reference-section" aria-label="Selected Elezorne clients"><div className="client-reference-heading"><span>SELECTED ORGANISATIONS WE'VE WORKED WITH</span><p>Working alongside teams across different sectors.</p></div><div className="client-marquee" role="region" aria-roledescription="carousel" aria-label="Masta Services Construction, Rayzone Group, Skin by Wendy Enterprise" tabIndex={0}><div className="client-marquee-track"><div className="client-marquee-group">{[[mastaLogo,"Masta Services Construction"],[rayzoneLogo,"Rayzone Group"],[wendyLogo,"Skin by Wendy Enterprise"]].map(([src,alt])=><div className="client-logo-card" key={alt}><img src={src} alt={alt}/></div>)}</div><div className="client-marquee-group" aria-hidden="true">{[[mastaLogo,"Masta Services Construction"],[rayzoneLogo,"Rayzone Group"],[wendyLogo,"Skin by Wendy Enterprise"]].map(([src,alt])=><div className="client-logo-card" key={alt}><img src={src} alt=""/></div>)}</div></div></div></section>

    <section className="platform-section home-platform" id="platform">
      <div className="section-kicker">THE PLATFORM <span>CONNECTED BUSINESS SYSTEMS</span></div>
      <div className="platform-heading"><div><h2>Every department,<br/><em>one source of truth.</em></h2></div><p>Disconnected spreadsheets and apps can make it difficult to see what is happening across a business. Odoo and Sage connect functions through shared records and workflows. Select a business area to see how it can work with the rest of the organisation.</p></div>
      <div className="platform-layout"><div className="platform-core"><span>CONNECTED BUSINESS SYSTEM</span><strong>ODOO <i>·</i> SAGE</strong><p>{selected.desc}</p><div className="home-module-connected"><b>CONNECTED TO</b><span>{selected.connected}</span></div><Link className="under-link" to="/solutions">Explore ERP options <ArrowRight size={15}/></Link></div><div className="platform-modules" role="group" aria-label="Select a business module">{modules.map(({Icon,title},i)=><button type="button" aria-pressed={activeModule===i} className={activeModule===i?"home-module-tab active":"home-module-tab"} key={title} onClick={()=>setActiveModule(i)}><Icon/><span>0{i+1}</span><b>{title}</b></button>)}</div></div>
      <p className="platform-note">Module availability and configuration depend on the selected product, edition, licensing and agreed project scope.</p>
      <Link className="under-link" to="/contact?service=erp">Not sure which modules you need? Ask for a module discussion <ArrowRight size={15}/></Link>
    </section>

    <section className="home-industries"><div className="home-section-heading"><div><span className="point-num">INDUSTRIES</span><h2>Solutions shaped around<br/><em>your business context.</em></h2></div><p>Our ERP services are suitable for organisations across different sectors. We assess each organisation’s processes and objectives before recommending a product or scope.</p></div><div className="home-industry-grid">{industries.map(({Icon,title,desc},i)=><article key={title}><div className="home-industry-icon"><Icon/></div><span>0{i+1} / INDUSTRY</span><h3>{title}</h3><p>{desc}</p></article>)}</div><p className="home-small-note">Sector fit depends on requirements, selected products and implementation scope.</p><Link className="under-link" to="/contact?service=erp">Discuss your industry requirements <ArrowRight size={15}/></Link></section>

    <section className="services-section home-services"><div className="section-kicker">OUR CORE SERVICES <span>INTEGRATED BUSINESS SOLUTIONS</span></div><div className="services-heading"><h2>Comprehensive solutions.<br/><em>One reliable partner.</em></h2><p>From ERP implementation and cloud hosting to custom software and commercial supply, our services address different parts of your organisation’s needs.</p></div><div className="service-list">{services.map(({Icon,num,title,desc,label,path})=><Link key={num} className="service-row" to={path}><span className="service-num">{num}</span><span className="service-icon-mark"><Icon/></span><h3>{title}</h3><p>{desc}</p><span className="service-label">{label}<ArrowUpRight size={16}/></span></Link>)}</div><Link className="under-link" to="/services">See all services <ArrowRight size={15}/></Link></section>

    <section className="home-delivery"><div className="home-section-heading"><div><span className="point-num">OUR APPROACH</span><h2>From business challenges<br/>to <em>practical solutions.</em></h2></div><p>We follow a structured approach so every engagement is understood, planned and delivered with clear objectives and responsibilities.</p></div><div className="home-delivery-grid">{deliveryStages.map(({Icon,num,title,desc})=><article key={num}><div className="home-stage-icon"><Icon/><span>{num}</span></div><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="home-delivery-links"><Link className="under-link" to="/solutions">View ERP solutions <ArrowRight size={15}/></Link><Link className="under-link" to="/training">Plan user training <ArrowRight size={15}/></Link></div></section>

    <section className="pricing-section" id="pricing"><div className="section-kicker">AFTER GO-LIVE <span>SUPPORT SCOPED TO YOUR TEAM</span></div><div className="pricing-heading"><div><h2>Care that keeps<br/><em>your system useful.</em></h2></div><p>Every implementation needs a clear path for questions, issue handling and improvement. Elezorne scopes the support arrangement with you, including channels, service windows, monthly allowance and response targets.</p></div><div className="care-plans"><article><span>FOR SMALLER TEAMS</span><h3>Essential</h3><p>Dependable help for teams that need a clear route to support.</p><ul><li>Email or agreed help-request channel</li><li>Coverage hours and monthly allowance defined in the proposal</li><li>Issue response targets agreed before support begins</li></ul></article><article className="care-featured"><span>FOR GROWING TEAMS</span><h3>Business</h3><p>Broader assistance for organisations that rely on their systems every day.</p><ul><li>Channels selected for your team</li><li>Extended coverage or larger monthly allowance can be scoped</li><li>Reviews and minor changes by agreement</li></ul></article><article><span>FOR COMPLEX OPERATIONS</span><h3>Premium</h3><p>A proactive arrangement for complex or business-critical environments.</p><ul><li>Named contact where included in scope</li><li>Priority handling and response targets agreed in writing</li><li>Scheduled reviews and planned enhancements</li></ul></article></div><div className="pricing-cta"><p>Support hours, response targets, service days, inclusions and fees are set out in a written proposal. No fixed price or response commitment is implied here.</p><Link className="button button-dark" to="/contact?service=support">Discuss a care plan <ArrowUpRight size={16}/></Link></div></section>

    <section className="home-training"><div><span className="point-num">PEOPLE MAKE THE SYSTEM WORK</span><h2>Prepare your team<br/>for <em>the new workflow.</em></h2><p>Role-based ERP training gives users time to practise tasks, checks and hand-offs before go-live. Build learning into the implementation plan.</p></div><Link className="button button-dark" to="/training">Explore ERP training <ArrowUpRight size={16}/></Link></section>

    <section className="closing-cta"><div><span className="section-kicker">START A CONVERSATION</span><h2>Tell us what you need<br/>to move <em>forward.</em></h2><p>We’ll help clarify the requirement and agree a practical next step.</p></div><Link to="/demo" className="button button-light">Book an ERP consultation <ArrowUpRight size={17}/></Link><CircleCheck className="cta-mark" size={110}/></section>
  </div>;
};
