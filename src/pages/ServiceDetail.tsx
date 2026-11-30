import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { Link } from "react-router-dom";
import erpImage from "../assets/erp-image.jpeg";

type ServiceContent = { kicker: string; title: string; intro: string; body: string; featuresHeading: string; features: string[]; process: string[]; cta: string; enquiry: string };

const serviceContent: Record<string, ServiceContent> = {
  "erp-solutions": {
    kicker: "ODOO PARTNER · SAGE ERP IMPLEMENTATION",
    title: "Transform business operations through intelligent ERP solutions.",
    intro: "Disconnected tools can create duplicated work, inconsistent data and limited visibility. Elezorne helps organisations connect key operations with ERP implementation, configuration, training and support.",
    body: "As an Odoo partner and provider of Sage ERP implementation services, we work with your team to understand current processes and plan a system around financial management, inventory, procurement, sales, people and other business functions.",
    featuresHeading: "ERP implementation services",
    features: ["ERP consulting and business analysis", "Odoo implementation and configuration", "Sage ERP implementation and accounting setup", "System customisation and development", "Data migration and system integration", "Training and user adoption", "Post-implementation support and maintenance"],
    process: ["Understand your current systems and business objectives", "Analyse workflows and confirm requirements", "Plan a suitable platform, scope and implementation sequence", "Configure, customise and migrate agreed information", "Train users and support transition to the new system", "Provide agreed technical assistance and optimisation"],
    cta: "Let's discuss your ERP project.",
    enquiry: "Discuss an ERP project",
  },
  "cloud-hosting": {
    kicker: "CLOUD HOSTING AND INFRASTRUCTURE",
    title: "Reliable cloud hosting for modern business operations.",
    intro: "Business applications should be accessible and ready to support the way your organisation works. Elezorne helps plan and manage hosting environments for ERP and other business applications.",
    body: "We assess application needs, authorised users, capacity, performance and budget to define an appropriate hosting approach. Our services are designed to establish secure, reliable environments that support accessibility, business continuity and operational flexibility. Hosting configuration, security controls, recovery plans and ongoing responsibilities are agreed for each project.",
    featuresHeading: "Cloud hosting services",
    features: ["Odoo ERP hosting", "Sage and business application hosting where supported", "Cloud server deployment and configuration", "Application and database hosting", "Server setup and management", "Backup and recovery planning", "System monitoring and maintenance", "Technical support and infrastructure optimisation"],
    process: ["Review applications, user needs and current infrastructure", "Plan hosting capacity and deployment requirements", "Configure server, application and database environments", "Agree backup, recovery, access and support responsibilities", "Deploy and validate the environment", "Maintain and review infrastructure as requirements change"],
    cta: "Talk to our hosting team.",
    enquiry: "Discuss cloud hosting",
  },
  "software-development": {
    kicker: "SOFTWARE DEVELOPMENT AND INTEGRATION",
    title: "Technology built around your business needs.",
    intro: "When standard applications do not address a defined business requirement, custom software can help. Elezorne combines technical delivery with an understanding of the process the software needs to support.",
    body: "We work with you to define requirements, assess the business and technical context, and develop a solution that aligns with organisational objectives. The delivery plan covers design, testing, deployment, user guidance and ongoing maintenance as agreed.",
    featuresHeading: "Development capabilities",
    features: ["Custom business software development", "Web application development", "Business process automation", "API development and third-party integrations", "ERP customisation and additional modules", "Database design and management", "Software maintenance and technical support"],
    process: ["Gather business and user requirements", "Analyse technical context and define the solution", "Design application architecture and user workflows", "Develop and test the agreed functionality", "Deploy and guide users through the solution", "Maintain and improve the application by agreement"],
    cta: "Have a software project in mind? Let's build it.",
    enquiry: "Discuss software development",
  },
  "general-merchandise": {
    kicker: "GENERAL MERCHANDISE AND COMMERCIAL SUPPLY",
    title: "Dependable commercial supply solutions.",
    intro: "Elezorne supports businesses, institutions and organisations with product sourcing and commercial supply based on client specifications and project requirements.",
    body: "We coordinate procurement and supply requirements by clarifying product specifications, quantities, quality expectations and delivery details, then sourcing products against the agreed request.",
    featuresHeading: "Supply categories",
    features: ["Office supplies and stationery", "Computer systems and IT accessories", "Office equipment and furniture", "Industrial and operational supplies", "Electrical and electronic materials", "Household and commercial products", "Institutional supplies", "Specialised and project-based procurement"],
    process: ["Assess product specifications and quantities", "Confirm quality, delivery location and timing requirements", "Source products and coordinate suppliers", "Check goods against the agreed specifications", "Coordinate delivery and fulfilment", "Provide the agreed procurement documentation"],
    cta: "Submit your procurement requirements.",
    enquiry: "Request a supply quote",
  },
};

export const ServiceDetailPage = ({ service }: { service: string }) => {
  const content = serviceContent[service];
  if (!content) return <main className="page-wrap"><span className="section-kicker">SERVICE / NOT FOUND</span><h1>This service page<br/><em>is unavailable.</em></h1><Link className="button button-dark" to="/services">View all services <ArrowRight size={16}/></Link></main>;

  return <main className="service-detail-page">
    <section className="service-content-hero"><span className="section-kicker">ELEZORNE / {content.kicker}</span><div><h1>{content.title}</h1><p>{content.intro}</p><Link className="button button-dark" to={`/contact?service=${service === "erp-solutions" ? "erp" : service === "cloud-hosting" ? "cloud" : service === "software-development" ? "development" : "supply"}`}>{content.enquiry} <ArrowUpRight size={16}/></Link></div></section>
    <section className="service-content-overview"><div><span className="point-num">A PRACTICAL, BUSINESS-LED APPROACH</span><h2>Start with the requirement.<br/><em>Shape the right solution.</em></h2></div><p>{content.body}</p></section>
    {service === "erp-solutions" && <section className="service-content-visual"><div><span className="point-num">ODOO BUSINESS APPLICATIONS</span><h2>Connected tools for <em>connected work.</em></h2><p>Odoo applications can support teams across accounting, CRM, sales, inventory, projects, HR, manufacturing and more. We help scope the apps and workflows that fit your requirements.</p></div><img src={erpImage} alt="Odoo business applications including HR, sales, project management, CRM, inventory, accounting, ecommerce, purchasing, manufacturing and website tools" /></section>}
    <section className="service-content-capabilities"><div><span className="point-num">WHAT WE DO</span><h2>{content.featuresHeading}</h2><p>Activities are selected and scoped to the needs, systems and delivery requirements of each engagement.</p></div><div className="service-content-feature-list">{content.features.map((feature,i)=><article key={feature}><span>{String(i+1).padStart(2,"0")}</span><p>{feature}</p><CircleCheck/></article>)}</div></section>
    <section className="service-content-process"><div><span className="point-num">HOW WE WORK</span><h2>From first discussion<br/>to <em>ongoing improvement.</em></h2></div><ol>{content.process.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><p>{step}</p></li>)}</ol></section>
    <section className="service-detail-cta"><div><span className="section-kicker">READY TO GET STARTED?</span><h2>{content.cta}</h2><p>Share your requirements and Elezorne will follow up to understand the scope and a useful next step.</p></div><Link className="button button-light" to={`/contact?service=${service === "erp-solutions" ? "erp" : service === "cloud-hosting" ? "cloud" : service === "software-development" ? "development" : "supply"}`}>Talk to Elezorne <ArrowUpRight size={16}/></Link></section>
  </main>;
};
