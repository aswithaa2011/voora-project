import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Phone, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Navbar({ onEnquireClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'projects' or 'commercial'

  const handleMouseEnter = (menu) => {
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] py-4 px-6 md:px-12 flex items-center justify-between">
      {/* Brand logo typographic / graphic */}
      <NavLink 
        to="/" 
        className="flex items-center gap-2 group"
      >
        <span className="font-serif text-2xl md:text-3xl tracking-[0.05em] font-extrabold text-[#1F2124] group-hover:text-[#F9BA2F] transition-colors duration-300">
          VOORA
        </span>
        <span className="w-1.5 h-1.5 bg-[#F9BA2F] rounded-full self-end mb-2" />
      </NavLink>

      {/* Desktop nav items */}
      <div className="hidden lg:flex items-center gap-10">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `text-xs uppercase tracking-widest font-semibold transition-colors py-2 ${
              isActive ? "text-[#F9BA2F]" : "text-[#1F2124] hover:text-[#F9BA2F]"
            }`
          }
        >
          Home
        </NavLink>

        {/* Projects dropdown */}
        <div 
          className="relative py-2"
          onMouseEnter={() => handleMouseEnter("projects")}
          onMouseLeave={handleMouseLeave}
        >
          <button className="text-xs uppercase tracking-widest font-semibold text-[#1F2124] hover:text-[#F9BA2F] flex items-center gap-1 transition-colors">
            Projects <ChevronDown size={12} />
          </button>
          
          {activeDropdown === "projects" && (
            <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-xl rounded-xl py-3 w-56 flex flex-col z-50 mt-1">
              <NavLink 
                to="/residential?filter=ongoing" 
                className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#1F2124] hover:bg-gray-50 hover:text-[#F9BA2F] transition-colors font-medium"
              >
                Ongoing Projects
              </NavLink>
              <NavLink 
                to="/residential?filter=upcoming" 
                className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#1F2124] hover:bg-gray-50 hover:text-[#F9BA2F] transition-colors font-medium"
              >
                Upcoming Projects
              </NavLink>
              <NavLink 
                to="/residential?filter=completed" 
                className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#1F2124] hover:bg-gray-50 hover:text-[#F9BA2F] transition-colors font-medium"
              >
                Completed Projects
              </NavLink>
            </div>
          )}
        </div>

        {/* Commercial dropdown */}
        <div 
          className="relative py-2"
          onMouseEnter={() => handleMouseEnter("commercial")}
          onMouseLeave={handleMouseLeave}
        >
          <button className="text-xs uppercase tracking-widest font-semibold text-[#1F2124] hover:text-[#F9BA2F] flex items-center gap-1 transition-colors">
            Commercial <ChevronDown size={12} />
          </button>
          
          {activeDropdown === "commercial" && (
            <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-xl rounded-xl py-3 w-56 flex flex-col z-50 mt-1">
              <NavLink 
                to="/commercial" 
                className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#1F2124] hover:bg-gray-50 hover:text-[#F9BA2F] transition-colors font-medium"
              >
                Ongoing & Completed
              </NavLink>
            </div>
          )}
        </div>

        <NavLink 
          to="/legacy" 
          className={({ isActive }) => 
            `text-xs uppercase tracking-widest font-semibold transition-colors py-2 ${
              isActive ? "text-[#F9BA2F]" : "text-[#1F2124] hover:text-[#F9BA2F]"
            }`
          }
        >
          About Us
        </NavLink>

        <NavLink 
          to="/conversation" 
          className={({ isActive }) => 
            `text-xs uppercase tracking-widest font-semibold transition-colors py-2 ${
              isActive ? "text-[#F9BA2F]" : "text-[#1F2124] hover:text-[#F9BA2F]"
            }`
          }
        >
          Contact Us
        </NavLink>
      </div>

      {/* CTA Button and phone call */}
      <div className="hidden lg:flex items-center gap-6">
        <a 
          href="tel:+914428234567" 
          className="text-xs tracking-wider font-semibold text-[#1F2124] hover:text-[#F9BA2F] transition-colors flex items-center gap-1.5"
        >
          <Phone size={14} className="text-[#F9BA2F]" /> +91 44 2823 4567
        </a>
        <Magnetic range={20}>
          <button 
            onClick={onEnquireClick}
            className="text-xs uppercase tracking-widest font-semibold bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-6 py-3 rounded-md transition-colors shadow-md cursor-pointer"
          >
            Enquire Now
          </button>
        </Magnetic>
      </div>

      {/* Mobile menu toggle */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden p-2 text-[#1F2124]"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-2xl p-6 flex flex-col gap-6 lg:hidden z-50 animate-fadeInDown">
          <NavLink 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm uppercase tracking-wider font-bold text-[#1F2124] border-b border-gray-50 pb-2"
          >
            Home
          </NavLink>
          
          <div className="flex flex-col gap-2 pl-2">
            <span className="text-[10px] uppercase tracking-widest text-[#6C757D]">Residential Projects</span>
            <NavLink 
              to="/residential?filter=ongoing" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-wider text-[#1F2124] pl-2"
            >
              Ongoing
            </NavLink>
            <NavLink 
              to="/residential?filter=upcoming" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-wider text-[#1F2124] pl-2"
            >
              Upcoming
            </NavLink>
            <NavLink 
              to="/residential?filter=completed" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-wider text-[#1F2124] pl-2"
            >
              Completed
            </NavLink>
          </div>

          <div className="flex flex-col gap-2 pl-2">
            <span className="text-[10px] uppercase tracking-widest text-[#6C757D]">Commercial Projects</span>
            <NavLink 
              to="/commercial" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-wider text-[#1F2124] pl-2"
            >
              Ongoing & Completed
            </NavLink>
          </div>

          <NavLink 
            to="/legacy" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm uppercase tracking-wider font-bold text-[#1F2124] border-b border-gray-50 pb-2"
          >
            About Us
          </NavLink>

          <NavLink 
            to="/conversation" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm uppercase tracking-wider font-bold text-[#1F2124] border-b border-gray-50 pb-2"
          >
            Contact Us
          </NavLink>

          <div className="flex flex-col gap-4 pt-4 border-t border-gray-100">
            <a 
              href="tel:+914428234567" 
              className="text-xs tracking-wider font-semibold text-[#1F2124] flex items-center gap-1.5 justify-center"
            >
              <Phone size={14} className="text-[#F9BA2F]" /> +91 44 2823 4567
            </a>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquireClick();
              }}
              className="text-xs uppercase tracking-widest font-semibold bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-6 py-3.5 rounded-md text-center shadow-md cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
