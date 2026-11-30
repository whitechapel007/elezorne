import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const links = [["Home", "/"], ["Solutions", "/solutions"], ["Services", "/services"], ["Training", "/training"], ["About", "/about"], ["Contact", "/contact"]];
  return <header className="site-header"><Link to="/" className="brand" onClick={() => setOpen(false)}><img className="brand-logo" src={logo} alt="" /> Elezorne</Link>
    <nav className="header-nav">{links.map(([label, href]) => <Link key={href} className={pathname === href ? "active" : ""} to={href}>{label}</Link>)}</nav>
    <Link to="/demo" className="header-cta">Book a discussion <ArrowUpRight size={15}/></Link>
    <button className="header-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    {open && <nav className="mobile-nav">{links.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link to="/demo" onClick={() => setOpen(false)}>Book a discussion ↗</Link></nav>}
  </header>;
};
