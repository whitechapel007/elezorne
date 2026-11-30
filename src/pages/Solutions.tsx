import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, CircleCheck, Factory, Landmark, PackageCheck, ShoppingCart, UsersRound } from "lucide-react";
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

export const SolutionsPage = () => <main className="services-page solutions-page">
  <section className="services-page-hero">
    <span className="section-kicker">ELEZORNE / BUSINESS SYSTEMS <span>ODOO · SAGE · CUSTOM WORK</span></span>
    <div className="services-page-intro">
      <div><h1>One clearer view<br/>of <em>the business.</em></h1><p>Choose connected business software around the work you need to manage. Elezorne helps assess requirements, plan modules and configure business systems so teams can share useful information across day-to-day operations.</p><Link className="button button-dark" to="/contact?service=erp">Discuss a solution <ArrowUpRight size={16}/></Link></div>
      <aside><span>SOLUTION DESIGN</span><h2>Start with your<br/>process and priorities.</h2><p>We consider your teams, workflows, data, existing software and delivery constraints before recommending a practical scope.</p><div><span><CircleCheck/>Business requirements</span><span><CircleCheck/>Connected workflows</span><span><CircleCheck/>Phased implementation</span></div></aside>
    </div>
  </section>

  <section className="services-challenge"><div><span className="point-num">THE PLATFORM IDEA</span><h2>Every function should work from <em>useful shared information.</em></h2></div><div><p>When customer, finance, purchasing, stock and people records sit in separate tools, teams may need to re-enter data or ask around to understand what has happened. An ERP system can connect those records through shared modules and agreed workflows.</p><p>The right configuration depends on the product, edition, licences, data and business process. Elezorne works with you to select the functions that fit the requirement and phase the work into a manageable implementation.</p></div></section>

  <section className="solution-catalogue"><div className="solution-heading"><div><span className="point-num">CONNECTED CAPABILITIES</span><h2>See how the modules<br/><em>work together.</em></h2></div><p>These are common business areas that an ERP or connected application may support. Exact features depend on the selected software, licence and project scope.</p></div><div className="solution-grid">{modules.map(({Icon,title,desc,connected},i)=><article className="solution-card" key={title}><div className="solution-card-top"><Icon/><span>0{i+1} / MODULE</span></div><h3>{title}</h3><p>{desc}</p><div className="solution-connected"><b>CONNECTED WITH</b><span>{connected}</span></div></article>)}</div></section>

  <section className="technology-section"><div><span className="point-num">PLATFORMS AND TECHNOLOGY</span><h2>Use the right tools<br/>for <em>your requirements.</em></h2><p>Elezorne’s current service information identifies Odoo and Sage business systems, alongside custom applications and integrations. We’ll discuss which product, modules and deployment options match your needs.</p></div><div className="technology-panels"><article><span>ERP PLATFORM</span><b>Odoo</b><p>Modular business applications that can bring finance, sales, stock, purchasing, people and other workflows into one configured environment.</p></article><article><span>BUSINESS SOFTWARE</span><b>Sage</b><p>Business management and finance software options for organisations seeking accounting, operational records and reporting capabilities.</p></article><article><span>EXTENSIONS</span><b>Custom development</b><p>Purpose-built software, workflow automation and integrations when the requirement calls for work beyond the standard configuration.</p></article></div></section>

  <section className="solutions-delivery"><div className="solution-heading"><div><span className="point-num">A STRUCTURED IMPLEMENTATION</span><h2>Seven stages from<br/>first workshop to <em>ongoing care.</em></h2></div><p>A typical implementation moves through the stages below. The final plan, deliverables and support model are agreed for each project, based on its size and requirements.</p></div><div className="implementation-stages">{stages.map(([n,title,desc])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div>{n!=="07"&&<ArrowRight size={16}/>}</article>)}</div><p className="solutions-footnote">Migration, training, integrations, testing and post-launch support are planned according to the data, platform, teams and scope involved.</p><Link className="under-link" to="/training">See team training options <ArrowRight size={15}/></Link></section>

  <section className="services-fit"><span className="point-num">BUILD A SUITABLE SCOPE</span><div><h2>Not sure which modules<br/><em>you need?</em></h2><p>Tell us which process is difficult to manage today, what tools you use and what needs to improve. We can help you frame the requirements and identify a useful starting point.</p><Link className="button button-light" to="/contact?service=erp">Request a solution discussion <ArrowUpRight size={16}/></Link></div></section>
</main>;
