import { ArrowUpRight, BookOpenCheck, CircleCheck, ClipboardList, MonitorPlay, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const learningAreas = [
  ["Finance and accounting", "Work with the records, approvals, invoices and reports relevant to your finance responsibilities."],
  ["Sales and customer workflows", "Practice customer records, enquiries, quotations, orders and follow-up tasks used by your team."],
  ["Procurement and inventory", "Learn the agreed steps for requests, purchasing, receipts, stock movement and exception handling."],
  ["People and payroll", "Understand the employee and payroll workflows available in the selected system and your assigned role."],
];

export const TrainingPage = () => <main className="training-page">
  <section className="services-page-hero">
    <span className="section-kicker">ELEZORNE / SKILLS DEVELOPMENT <span>ERP AND BUSINESS SYSTEMS</span></span>
    <div className="services-page-intro">
      <div><h1>Help your team use<br/>the system with <em>confidence.</em></h1><p>Good software adoption depends on people knowing how to do their work in the system. Elezorne training is planned around your configured workflows, user roles and day-to-day tasks, with practical guidance that helps teams prepare for implementation and go-live.</p><Link className="button button-dark" to="/contact?service=training">Plan team training <ArrowUpRight size={16}/></Link></div>
      <aside><span>LEARNING THAT FITS THE WORK</span><h2>Practice real tasks.<br/>Build team confidence.</h2><p>Training scope follows the platform, modules, team size and learning needs agreed for your project.</p><div><span><BookOpenCheck/>Role-based topics</span><span><MonitorPlay/>Guided practice</span><span><UsersRound/>Team sessions</span></div></aside>
    </div>
  </section>

  <section className="training-intro"><div><span className="point-num">WHY TRAINING MATTERS</span><h2>Make the system useful<br/>in <em>everyday work.</em></h2></div><div><p>People need to understand not only which buttons to select, but how their work connects with other roles and processes. Training can help users enter and check information, follow approvals, find reports, handle common exceptions and know where to get help.</p><p>We align learning with the configured system and the responsibilities of each user group. That gives teams time to practise before relying on new workflows in live operations.</p></div></section>

  <section className="training-method"><div className="section-kicker">HOW LEARNING IS ORGANISED <span>AGREED FOR YOUR TEAM</span></div><div className="training-method-grid">{[{Icon:ClipboardList,n:"01 / PREPARE",title:"Understand user roles",desc:"Identify who will use the system, the tasks they perform and the process knowledge each role needs."},{Icon:MonitorPlay,n:"02 / PRACTISE",title:"Work through real scenarios",desc:"Use guided examples based on the configured workflows so participants can practise common tasks and checks."},{Icon:BookOpenCheck,n:"03 / REINFORCE",title:"Support adoption",desc:"Provide agreed reference material, answer questions and identify where users may need follow-up guidance."}].map(({Icon,n,title,desc})=><article key={n}><Icon/><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>

  <section className="training-topics"><div className="training-topics-heading"><span className="point-num">PRACTICAL TOPIC AREAS</span><h2>Learn the workflows<br/><em>your role depends on.</em></h2><p>Training topics depend on which products and modules are selected. We tailor the session plan to the system configuration and approved project scope.</p></div><div className="training-topic-list">{learningAreas.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><CircleCheck size={18}/></article>)}</div></section>

  <section className="training-formats"><div><span className="point-num">DELIVERY FORMATS</span><h2>Choose a learning format<br/>that fits <em>your operation.</em></h2><p>We can agree the best approach for your users and project, based on access to the system, team availability and where the work happens.</p></div><div className="training-format-grid"><article><b>Team workshops</b><p>Bring users from the same workflow together to learn roles, hand-offs and shared responsibilities.</p></article><article><b>One-to-one guidance</b><p>Focus on the tasks and questions most relevant to a particular role or user group.</p></article><article><b>On-the-job walkthroughs</b><p>Practice agreed workflows in context during implementation or adoption, where project arrangements allow.</p></article><article><b>Remote or in-person sessions</b><p>Choose a delivery format by agreement, subject to location, equipment and project requirements.</p></article></div></section>

  <section className="training-outcomes"><div className="section-kicker">WHAT PARTICIPANTS SHOULD TAKE AWAY <span>PRACTICAL AND ROLE-RELEVANT</span></div><div className="training-outcome-grid">{["Complete common tasks in the configured system","Understand how work passes between roles","Recognise required checks and information","Find reports and follow agreed procedures","Know how to raise questions or support requests"].map((item,i)=><div key={item}><span>0{i+1}</span><p>{item}</p></div>)}</div><p className="training-note">Training scope, materials, delivery arrangements and any post-session support are agreed in the proposal. Elezorne does not claim vendor certification through this training page.</p></section>

  <section className="services-fit"><span className="point-num">PREPARING FOR A NEW SYSTEM?</span><div><h2>Include your people<br/>in the <em>implementation plan.</em></h2><p>Share the platform, teams and workflows you want to train. Elezorne can help shape a learning plan around the project and users’ responsibilities.</p><Link className="button button-light" to="/contact?service=training">Ask about training <ArrowUpRight size={16}/></Link></div></section>
</main>;
