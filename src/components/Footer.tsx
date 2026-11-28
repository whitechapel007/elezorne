import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand">
            <span className="brand-symbol">E</span> Elezorne
          </Link>
          <p className="footer-blurb">
            ELEZORNE Nigeria Limited specializes in business process optimization solutions designed to help organizations improve operational efficiency, reduce costs, and drive sustainable growth.
          </p>
          <div className="footer-socials">
            <a href="https://wa.me/234706684596" target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <MessageCircle size={20} />
            </a>
            <span>LinkedIn</span>
            <span>YouTube</span>
            <span>Instagram</span>
          </div>
        </div>

        <div className="footer-columns">
          <div>
            <h4>EXPLORE</h4>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Case Studies</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/demo">Book a Demo</Link>
          </div>

          <div>
            <h4>SERVING NIGERIA</h4>
            <span>Supporting businesses and organizations across Nigeria with proven optimization solutions.</span>
            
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
                <a href="tel:+2347066845968" className="hover:underline">
                  +234 706 684 5968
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
                <a href="https://wa.me/234706684596" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  WhatsApp: +234 706 684 5968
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
              Schedule a Demo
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
