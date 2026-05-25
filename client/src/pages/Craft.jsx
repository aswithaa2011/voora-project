import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CheckCircle2, ShieldCheck, Cpu, Clock } from "lucide-react";

export default function Craft() {
  const pageRef = useRef(null);

  const pillars = [
    {
      title: "Strong Backward Integration",
      icon: <Cpu size={24} className="text-[#F9BA2F]" />,
      desc: "By owning and managing key concrete processing, steel fabrication, and engineering resources internally, we eliminate third-party delays and verify raw material safety."
    },
    {
      title: "Stringent Quality Control",
      icon: <ShieldCheck size={24} className="text-[#F9BA2F]" />,
      desc: "Every metric ton of Portland cement and structural rebar is tested in our in-house laboratories, guaranteeing absolute safety parameters before site deployment."
    },
    {
      title: "Precise Architectural Engineering",
      icon: <CheckCircle2 size={24} className="text-[#F9BA2F]" />,
      desc: "Our design blueprints focus heavily on spatial calculations, optimizing layouts for native lighting, air circulation, and long-term wear resistance."
    },
    {
      title: "Commitment to Timely Completion",
      icon: <Clock size={24} className="text-[#F9BA2F]" />,
      desc: "Voora has built a 30-year Chennai reputation on absolute delivery schedules, ensuring that residential handovers occur precisely as promised."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fades
      gsap.fromTo(
        ".craft-fade",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.0, stagger: 0.15, ease: "power3.out" }
      );

      // Card entries
      gsap.fromTo(
        ".pillar-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".pillars-grid",
            start: "top 80%"
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="w-full min-h-screen py-32 px-6 flex flex-col items-center pt-[100px]">
      
      {/* Page Header */}
      <div className="max-w-3xl text-center mb-20 mt-12">
        <span className="craft-fade text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
          Our Standard
        </span>
        <h1 className="craft-fade font-serif text-4xl md:text-5xl text-[#1F2124] mb-6 font-extrabold">
          The Voora <span className="text-[#F9BA2F]">Promise</span>
        </h1>
        <p className="craft-fade text-sm md:text-base text-[#6C757D] font-light leading-relaxed">
          How we build matters. With a 30-year foundation in Chennai's luxury real estate sector, we have engineered a system of backward integration to guarantee construction precision.
        </p>
      </div>

      {/* Grid of Pillars */}
      <div className="pillars-grid w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {pillars.map((pillar, idx) => (
          <div 
            key={idx}
            className="pillar-card bg-white border border-gray-100 p-8 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:shadow-lg transition-shadow duration-300 text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] border border-gray-100 flex items-center justify-center mb-6">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1F2124] mb-3">
                {pillar.title}
              </h3>
              <p className="text-xs md:text-sm text-[#6C757D] font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Narrative Section */}
      <div className="max-w-4xl w-full bg-[#F8F9FA] border border-gray-100 p-8 md:p-12 rounded-3xl text-left">
        <h3 className="font-serif text-2xl text-[#1F2124] mb-4 font-bold">
          Precision, Sustainability, and Timely Completion
        </h3>
        <p className="text-sm text-[#6C757D] font-light leading-relaxed mb-6">
          This success stems from our strong backward integration and stringent quality control measures. Today, the name “Voora” is synonymous with trust, excellence, and customer satisfaction—a legacy shaped by the loyalty and confidence of our clients.
        </p>
        <p className="text-sm text-[#6C757D] font-light leading-relaxed">
          Founded by the visionary Shri Voora Lakshminarasimha Rao, the company is now helmed by his sons, Pavan Voora and Suman Voora, whose leadership continues to uphold the tradition of excellence and progress.
        </p>
      </div>

    </div>
  );
}
