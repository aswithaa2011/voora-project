import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import axios from "axios";
import { ArrowRight, Compass, Building, Trophy, ShieldCheck } from "lucide-react";
import Magnetic from "../components/Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  const statsRef = useRef(null);
  const yearsRef = useRef(null);
  const sqftRef = useRef(null);
  const familiesRef = useRef(null);
  const projectsRef = useRef(null);

  const heroSlides = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpCVytpUCkYLa17wyjF7De72cP-G0S1Pxs2Q&s",
      title: "OPULENT SEA-FACING LIVING",
      subtitle: "Voora One Sea - ECR",
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPVFP8KZs2FSYrooIrAUNStTdvFLrr6rFeKQ&s",
      title: "EXCLUSIVE LUXURY RESIDENCES",
      subtitle: "Voora Beckford - Nungambakkam",
    },
    {
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      title: "MODERN SPATIAL MASTERPIECES",
      subtitle: "Voora Westside - Ramapuram",
    }
  ];

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/projects");
        if (response.data?.success) {
          // Limit to first 3 ongoing projects for display
          setProjects(response.data.data.slice(0, 3));
        }
      } catch (err) {
        console.error("Failed to load projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // GSAP metrics count-up
  useEffect(() => {
    const statsCtx = gsap.context(() => {
      const startCount = (targetRef, endVal, prefix = "", suffix = "") => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: endVal,
          duration: 2.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          onUpdate: () => {
            if (targetRef.current) {
              targetRef.current.innerText = `${prefix}${Math.floor(obj.val)}${suffix}`;
            }
          }
        });
      };

      startCount(yearsRef, 30, "", "");
      startCount(sqftRef, 2, "", "M");
      startCount(familiesRef, 1700, "", "+");
      startCount(projectsRef, 70, "", "+");
    }, statsRef);

    return () => statsCtx.revert();
  }, []);

  return (
    <div className="w-full flex flex-col items-center pt-[72px]">
      
      {/* 1. Carousel Hero Banner Slider */}
      <section className="w-full h-[65vh] md:h-[80vh] relative overflow-hidden bg-gray-950">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Slide Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover brightness-[0.7] transform scale-100 transition-transform duration-[6000ms] ease-out"
              style={{ transform: activeSlide === index ? "scale(1.05)" : "scale(1)" }}
            />
            {/* Text Overlay */}
            <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-8 md:px-24 z-20">
              <span className="text-xs md:text-sm uppercase tracking-[0.25em] text-[#F9BA2F] font-bold mb-3 drop-shadow">
                {slide.subtitle}
              </span>
              <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-black leading-tight max-w-3xl drop-shadow mb-6">
                {slide.title}
              </h1>
              <Magnetic range={20}>
                <Link
                  to="/spaces"
                  className="text-xs uppercase tracking-widest bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-8 py-3.5 rounded-md font-bold transition-all shadow-lg flex items-center gap-2"
                >
                  Explore Spaces <ArrowRight size={14} />
                </Link>
              </Magnetic>
            </div>
          </div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-6 right-8 flex gap-3 z-30">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSlide === idx ? "bg-[#F9BA2F] scale-125" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Official Welcome Biography Section */}
      <section className="py-20 px-6 max-w-6xl w-full text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
              About Voora
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1F2124] mb-8 font-extrabold leading-tight">
              One of The Leading <br />
              <span className="text-[#F9BA2F]">Builders in Chennai</span>
            </h2>
            <div className="space-y-6 text-sm text-[#6C757D] leading-relaxed font-light">
              <p>
                Welcome to Voora, a leading builders in Chennai-based real estate company with a legacy spanning over 30 years. Renowned for creating remarkable residential and commercial landmarks, Voora has left an indelible mark on Chennai’s skyline.
              </p>
              <p>
                Voora’s portfolio features various properties, from towering high-rise apartments and opulent villas to contemporary commercial complexes. Every unit is meticulously crafted, offering exceptional value to our esteemed buyers through prime locations, superior craftsmanship, and thoughtful design.
              </p>
              <p>
                With an unwavering focus on quality, Voora has earned a reputation for delivering projects that exemplify precision, sustainability, and timely completion. Today, the name “Voora” is synonymous with trust, excellence, and customer satisfaction.
              </p>
            </div>
          </div>

          {/* Founders Bio and Key Pillars */}
          <div className="bg-[#F8F9FA] p-8 md:p-12 rounded-2xl border border-gray-100 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif text-xl text-[#1F2124] mb-4 font-bold">
                Legacy and Leadership
              </h3>
              <p className="text-sm text-[#6C757D] font-light leading-relaxed mb-8">
                Founded by the visionary <strong>Shri Voora Lakshminarasimha Rao</strong>, the company is now helmed by his sons, <strong>Pavan Voora</strong> and <strong>Suman Voora</strong>, whose leadership continues to uphold the tradition of excellence, progressive design, and structural progress.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div className="flex flex-col items-start text-left">
                <Trophy size={20} className="text-[#F9BA2F] mb-2" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124]">Trust</span>
                <span className="text-[9px] text-[#6C757D] mt-1 font-light">30+ year promise</span>
              </div>
              <div className="flex flex-col items-start text-left">
                <Building size={20} className="text-[#F9BA2F] mb-2" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124]">Precision</span>
                <span className="text-[9px] text-[#6C757D] mt-1 font-light">Exceptional value</span>
              </div>
              <div className="flex flex-col items-start text-left">
                <ShieldCheck size={20} className="text-[#F9BA2F] mb-2" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124]">Quality</span>
                <span className="text-[9px] text-[#6C757D] mt-1 font-light">Stringent standards</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Statistics Section */}
      <section ref={statsRef} className="w-full py-16 bg-[#F8F9FA] border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="flex flex-col items-center">
            <h3 ref={yearsRef} className="text-4xl md:text-5xl font-serif text-[#1F2124] font-extrabold mb-2">
              0
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#6C757D] font-semibold">Years Experience</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 ref={sqftRef} className="text-4xl md:text-5xl font-serif text-[#1F2124] font-extrabold mb-2">
              0
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#6C757D] font-semibold">Sqft Constructed</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 ref={familiesRef} className="text-4xl md:text-5xl font-serif text-[#1F2124] font-extrabold mb-2">
              0
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#6C757D] font-semibold">Happy Families</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 ref={projectsRef} className="text-4xl md:text-5xl font-serif text-[#1F2124] font-extrabold mb-2">
              0
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#6C757D] font-semibold">Completed Projects</p>
          </div>

        </div>
      </section>

      {/* 4. Active Project Showcase Grid */}
      <section className="py-24 px-6 max-w-6xl w-full text-left">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
              Portfolios
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1F2124] font-extrabold">
              Ongoing <span className="text-[#F9BA2F]">Developments</span>
            </h2>
          </div>
          <Link
            to="/spaces?filter=ongoing"
            className="text-xs uppercase tracking-widest text-[#F9BA2F] hover:text-[#E0A620] font-bold transition-colors flex items-center gap-1.5 mt-4 md:mt-0"
          >
            View All Ongoing Projects <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <span className="text-xs uppercase tracking-widest text-[#F9BA2F] animate-pulse">
              Assembling structural panels...
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project._id} 
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.03)] flex flex-col group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover zoom-hover-img"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-gray-100 px-3 py-1 rounded-full">
                    <span className="text-[9px] uppercase tracking-widest text-[#1F2124] font-bold">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg text-[#1F2124] font-bold mb-2 group-hover:text-[#F9BA2F] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-[#6C757D] font-light leading-relaxed mb-6">
                      {project.description.slice(0, 100)}...
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-50 text-[10px] text-[#6C757D]">
                    <span className="flex items-center gap-1">
                      <Compass size={12} className="text-[#F9BA2F]" /> {project.location}
                    </span>
                    <Link
                      to="/spaces"
                      className="uppercase tracking-widest text-[#F9BA2F] font-bold hover:text-[#1F2124] transition-colors"
                    >
                      Enquire →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
