import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Factory, Landmark, PackageCheck, ShoppingCart, Truck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const modules = [
  { Icon: Landmark, title: "Finance and accounting", desc: "Organise core financial records, invoicing, payables, receivables, reconciliations and reporting in line with the selected product and agreed configuration.", connected: "Connects with sales, purchasing, stock and payroll records." },
  { Icon: ShoppingCart, title: "Sales and customer management", desc: "Keep customer records, enquiries, quotations, orders and follow-up activity visible to the teams responsible for moving each relationship forward.", connected: "Connects customer activity with inventory, fulfilment and finance." },
  { Icon: PackageCheck, title: "Procurement and inventory", desc: "Coordinate purchase requests, approvals, supplier records, receipts and stock movement, with clearer information about what is available and what needs attention.", connected: "Connects purchasing with suppliers, warehouses, sales and accounting." },
  { Icon: UsersRound, title: "People and payroll", desc: "Support employee records and agreed HR or payroll workflows, with role-appropriate access and a defined link to finance where the chosen system supports it.", connected: "Connects people processes with reporting and financial records." },
  { Icon: Factory, title: "Manufacturing and quality", desc: "For organisations with production needs, plan work orders, materials, production steps and quality checks where these capabilities are available in the selected platform.", connected: "Connects production planning with stock, purchasing and costing." },
  { Icon: ChartNoAxesCombined, title: "Reporting and business insight", desc: "Bring agreed operational information into useful reports and dashboards so managers can follow activity, exceptions and performance measures.", connected: "Uses connected records across the modules in scope." },
];

const stages = [
  ["01", "Analysis", "Map how work runs today, identify information gaps and agree the outcomes and priorities."],
  ["02", "Planning", "Define the solution scope, roles, sequence, responsibilities, risks and project checkpoints."],
  ["03", "Implementation", "Configure the selected product and agreed modules around the approved workflows."],
  ["04", "Data migration", "Prepare, review and transfer agreed records, with validation before they are used in the new system."],
  ["05", "Training", "Prepare each user group to complete its tasks and understand the controls in the configured system."],
  ["06", "Go-live", "Coordinate launch readiness, user support arrangements and issue ownership for the agreed cutover."],
  ["07", "Care", "Agree post-launch support, maintenance and improvement priorities to suit the system and team."],
];

const productFamilies = [
  { Icon: ChartNoAxesCombined, group: "ERP AND FINANCE", title: "Sage X3", desc: "For organisations reviewing an ERP environment across finance and wider operational processes." },
  { Icon: Landmark, group: "ACCOUNTING AND BUSINESS MANAGEMENT", title: "Sage 300cloud · Sage 200 Evolution · Sage 50c Pastel", desc: "Accounting and business management options for different operating models and levels of complexity." },
  { Icon: UsersRound, group: "HR AND PAYROLL", title: "Sage 300 People · Sage VIP Premier", desc: "Support employee administration and payroll workflows, with available features depending on product, country and edition." },
  { Icon: ShoppingCart, group: "CUSTOMER RELATIONSHIP MANAGEMENT", title: "Sage CRM · CRM Premium", desc: "Customer relationship capabilities, including CRM Premium as a Sage 200 Evolution add-on where available." },
  { Icon: Truck, group: "FLEET MANAGEMENT", title: "Optimum Automotive", desc: "A fleet management solution category for organisations managing vehicle operations." },
];

const featureGroups = [
  { Icon: Landmark, title: "FINANCE CONTROL", desc: "Multi-currency processing, bank reconciliation, tax reporting and fiscal-period management." },
  { Icon: UsersRound, title: "PEOPLE OPERATIONS", desc: "Payroll and HR workflows, employee and manager self-service, and recruitment processes." },
  { Icon: PackageCheck, title: "FLEXIBLE OPERATIONS", desc: "Transaction processing and business workflows configured around the organisation and chosen product." },
  { Icon: ChartNoAxesCombined, title: "DECISION SUPPORT", desc: "Dashboards and analytical reports that help teams review activity and make informed decisions." },
];

export const SolutionsPage = () => <main className="services-page solutions-page">
  <section className="services-page-hero">
    <span className="section-kicker">ELEZORNE / BUSINESS SYSTEMS <span>ODOO PARTNER · SAGE ERP · CLOUD · CUSTOM WORK</span></span>
    <div className="services-page-intro">
      <div><h1>One clearer view<br/>of <em>the business.</em></h1><p>As an Odoo partner and provider of Sage ERP implementation services, Elezorne helps assess requirements, plan modules and configure connected business systems around the work you need to manage.</p><Link className="button button-dark" to="/contact?service=erp">Discuss a solution <ArrowUpRight size={16}/></Link></div>
      <aside><span>SOLUTION DESIGN</span><h2>Start with your<br/>process and priorities.</h2><p>We consider your teams, workflows, data, existing software and delivery constraints before recommending a practical scope.</p><div><span><CircleCheck/>Business requirements</span><span><CircleCheck/>Connected workflows</span><span><CircleCheck/>Phased implementation</span></div></aside>
    </div>
  </section>

  <section className="services-challenge"><div><span className="point-num">DESIGNED TO GROW</span><h2>Build for today's needs<br/>and tomorrow's <em>business.</em></h2></div><div><p>Business management solutions should support the organisation you have now while leaving room for the one you are becoming. Elezorne helps SMEs and larger organisations consider long-term sustainability, growth plans and relevant industry practices when assessing a system.</p><p>When customer, finance, purchasing, stock and people records sit in separate tools, teams may need to re-enter data or ask around to understand what has happened. An ERP system can connect those records through shared modules and agreed workflows.</p><p>The right configuration depends on the product, edition, licences, data, applicable legislation and business process. We help define a practical scope that fits current requirements and can be reviewed as the organisation changes.</p></div></section>

  <section className="solution-catalogue"><div className="solution-heading"><div><span className="point-num">CONNECTED CAPABILITIES</span><h2>See how the modules<br/><em>work together.</em></h2></div><p>These are common business areas that an ERP or connected application may support. Exact features depend on the selected software, licence and project scope.</p></div><div className="solution-grid">{modules.map(({Icon,title,desc,connected},i)=><article className="solution-card" key={title}><div className="solution-card-top"><Icon/><span>0{i+1} / MODULE</span></div><h3>{title}</h3><p>{desc}</p><div className="solution-connected"><b>CONNECTED WITH</b><span>{connected}</span></div></article>)}</div></section>

  <section className="solution-features"><div className="solution-heading"><div><span className="point-num">CAPABILITIES TO EXPLORE</span><h2>Tools for better control<br/>and <em>clearer decisions.</em></h2></div><p>Depending on the software and configuration, business systems can help teams manage complex processes, improve productivity, streamline routine work and deliver more consistent customer service.</p></div><div className="solution-feature-grid">{featureGroups.map(({Icon,title,desc},i)=><article key={title}><div className="solution-feature-icon"><Icon/></div><span>0{i+1} / FEATURE AREA</span><h3>{title}</h3><p>{desc}</p></article>)}</div><p className="solutions-footnote">Feature availability varies by product, edition, licence, local requirements and configuration. Compliance needs should be confirmed against current legislation and reviewed with the appropriate professional advisers.</p></section>

  <section className="solution-products" id="product-range"><div className="solution-heading"><div><span className="point-num">PRODUCT FAMILIES</span><h2>Explore the right fit<br/>for <em>your operation.</em></h2></div><p>Products can serve different needs and levels of complexity. Elezorne can help compare requirements, existing processes and available product capabilities before a selection is made.</p></div><div className="solution-product-grid">{productFamilies.map(({Icon,group,title,desc},i)=><article key={group}><div className="solution-product-card-top"><Icon/><span>{String(i+1).padStart(2,"0")} / {group}</span></div><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="solution-product-cta"><p>Not sure which product or modules suit your organisation?</p><Link className="button button-dark" to="/contact?service=erp">Request a product comparison <ArrowUpRight size={16}/></Link></div></section>

  <section className="technology-section"><div><span className="point-num">PLATFORMS AND TECHNOLOGY</span><h2>Use the right tools<br/>for <em>your requirements.</em></h2><p>Elezorne is an Odoo partner and provides Sage ERP implementation services. We also support cloud infrastructure, custom applications and integrations. Product capabilities, licensing and deployment options are confirmed for each project.</p></div><div className="technology-panels"><article><span>ODOO PARTNER</span><b>Odoo</b><p>Implementation, configuration, customisation, training and support across Odoo’s integrated applications: accounting, CRM and sales, inventory and warehouse, purchases, manufacturing, projects, HR and payroll, expenses, approvals, and point of sale.</p></article><article><span>SAGE ERP SERVICES</span><b>Sage</b><p>Implementation and support to strengthen financial management, accounting, inventory and business operations.</p></article><article><span>INFRASTRUCTURE</span><b>Cloud hosting</b><p>Hosting for ERP and business applications, with server, database, backup, maintenance and support scope agreed for the environment.</p></article><article><span>EXTENSIONS</span><b>Custom development</b><p>Purpose-built software, workflow automation and integrations when the requirement calls for work beyond standard configuration.</p></article></div></section>

  <section className="solutions-delivery"><div className="solution-heading"><div><span className="point-num">A STRUCTURED IMPLEMENTATION</span><h2>Seven stages from<br/>first workshop to <em>ongoing care.</em></h2></div><p>A typical implementation moves through the stages below. The final plan, deliverables and support model are agreed for each project, based on its size and requirements.</p></div><div className="implementation-stages">{stages.map(([n,title,desc])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div>{n!=="07"&&<ArrowRight size={16}/>}</article>)}</div><p className="solutions-footnote">Migration, training, integrations, testing and post-launch support are planned according to the data, platform, teams and scope involved.</p><Link className="under-link" to="/training">See team training options <ArrowRight size={15}/></Link></section>

  <section className="services-fit"><span className="point-num">BUILD A SUITABLE SCOPE</span><div><h2>Not sure which modules<br/><em>you need?</em></h2><p>Tell us which process is difficult to manage today, what tools you use and what needs to improve. We can help you frame the requirements and identify a useful starting point.</p><Link className="button button-light" to="/contact?service=erp">Request a solution discussion <ArrowUpRight size={16}/></Link></div></section>
</main>;
