import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle } from "lucide-react";
import logo from "../assets/logo.jpeg";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand">
            <img className="brand-logo" src={logo} alt="" /> Elezorne
          </Link>
          <p className="footer-blurb">
            Technology. Solutions. Growth. Elezorne Nigeria Limited provides ERP implementation, cloud hosting, software development and commercial supply for organisations across Nigeria.
          </p>
          <div className="footer-socials">
            <a href="https://wa.me/2348122978069" target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <MessageCircle size={20} />
            </a>
            <a href="https://www.linkedin.com/company/elezorne/" target="_blank" rel="noopener noreferrer" title="LinkedIn">LinkedIn</a>
          </div>
        </div>

        <div className="footer-columns">
          <div>
            <h4>EXPLORE</h4>
            <Link to="/">Home</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/services">Services</Link>
            <Link to="/erp-solutions">ERP solutions</Link>
            <Link to="/cloud-hosting">Cloud hosting</Link>
            <Link to="/software-development">Software development</Link>
            <Link to="/general-merchandise">General merchandise</Link>
            <Link to="/training">Training</Link>
            <a href="/#platform">Platform</a>
            <a href="/#pricing">Pricing and support</a>
            <Link to="/contact">Contact Us</Link>
            <Link to="/demo">Request a consultation</Link>
          </div>

          <div>
            <h4>SERVING NIGERIA</h4>
            <span>Abuja-based business and technology support, scoped to each organisation’s requirements.</span>
            
            <h4 className="footer-sayhello">GET IN TOUCH</h4>
            
            <div className="space-y-3 mt-2">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-brand-gold" />
                <a href="mailto:ceo@elezornenig.com" className="hover:underline">
                  ceo@elezornenig.com
                </a>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-brand-gold" />
                <a href="tel:+2348122978069" className="hover:underline">
                  +234 812 297 8069
                </a>
              </div>
              
              <div className="flex items-center gap-2">
                <MessageCircle size={16} className="text-brand-gold" />
                <a href="https://wa.me/2348122978069" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  WhatsApp: +234 812 297 8069
                </a>
              </div>
            </div>

            <div className="mt-4 p-3 bg-primary-50 rounded-lg text-sm">
              <p className="font-semibold text-primary-900 mb-1">📍 Location</p>
              <p className="text-primary-700">
                Block M0000, Shop E111, First Floor,<br/>
                APO Urban Shelter Market,<br/>
                APO Resettlement, Abuja, FCT, Nigeria
              </p>
            </div>

            <Link to="/demo" className="mt-4 inline-block bg-gradient-to-r from-brand-gold to-brand-darkGreen text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Request a consultation
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Copyright © {currentYear} ELEZORNE Nigeria Limited. All rights reserved.</span>
        <span>Powered with ❤️ by Elezorne</span>
      </div>
    </footer>
  );
};
