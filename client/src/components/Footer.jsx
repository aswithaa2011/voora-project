import { NavLink } from "react-router-dom";
import { Compass, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-24 bg-[#1F2124] text-white pt-16 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left relative z-10">
        
        {/* Brand/About column */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-serif text-2xl tracking-[0.05em] font-extrabold text-[#F9BA2F]">
              VOORA
            </span>
            <span className="w-1.5 h-1.5 bg-white rounded-full self-end mb-1" />
          </div>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-6 font-light">
            Renowned for creating remarkable residential and commercial landmarks, Voora is one of the leading builders in Chennai, delivering projects of precision, trust, and timely completion.
          </p>
          <div className="flex gap-4 flex-wrap text-gray-400 text-xs">
            <span className="hover:text-[#F9BA2F] transition-colors">Residential</span>
            <span>•</span>
            <span className="hover:text-[#F9BA2F] transition-colors">Commercial</span>
            <span>•</span>
            <span className="hover:text-[#F9BA2F] transition-colors">Corporate Landmarks</span>
          </div>
        </div>

        {/* Corporate Address */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#F9BA2F] mb-4 font-semibold">Coordinates</h4>
          <ul className="space-y-3 text-sm text-gray-400 font-light">
            <li className="flex items-start gap-2">
              <Compass size={16} className="text-[#F9BA2F] flex-shrink-0 mt-0.5" />
              <span>
                No. 28, Voora Towers,<br />
                Nungambakkam High Road,<br />
                Chennai - 600034
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-[#F9BA2F]" />
              <span>+91 44 2823 4567</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-[#F9BA2F]" />
              <span>info@voora.co.in</span>
            </li>
          </ul>
        </div>

        {/* Menu Navigation links */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#F9BA2F] mb-4 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><NavLink to="/" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">Home</NavLink></li>
            <li><NavLink to="/legacy" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">About Us</NavLink></li>
            <li><NavLink to="/residential" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">Residential</NavLink></li>
            <li><NavLink to="/commercial" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">Commercial</NavLink></li>
            <li><NavLink to="/craft" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">Quality Standard</NavLink></li>
            <li><NavLink to="/conversation" className="text-gray-400 hover:text-[#F9BA2F] transition-colors">Contact Us</NavLink></li>
          </ul>
        </div>
      </div>

      {/* Copyright border */}
      <div className="mt-16 max-w-6xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs font-light relative z-10">
        <p>© {currentYear} Voora. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Chennai, Tamil Nadu, India.</p>
      </div>
    </footer>
  );
}
