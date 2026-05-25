import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Award, Building, HeartHandshake } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Legacy() {
  const pageRef = useRef(null);
  
  const milestones = [
    {
      year: "1993",
      title: "Inception & Vision",
      icon: <Trophy size={16} />,
      desc: "Founded by Shri Voora Lakshminarasimha Rao with a foundational promise of trust, structural precision, and customer satisfaction in Chennai's budding real estate sector."
    },
    {
      year: "2001",
      title: "Residential Landmarks",
      icon: <Award size={16} />,
      desc: "Completed several signature housing communities in core Chennai locales. Established a standard for premium wood details, local stone foundations, and strict delivery times."
    },
    {
      year: "2008",
      title: "Commercial Scaling",
      icon: <Building size={16} />,
      desc: "Expanded into high-density commercial complexes and modern technology spaces. Pavan Voora and Suman Voora assume leadership, ushering in advanced building methodologies."
    },
    {
      year: "2016",
      title: "Backward Quality Integration",
      icon: <HeartHandshake size={16} />,
      desc: "Pioneered in-house material testing laboratories and concrete mixture units, eliminating third-party inspection lags to ensure absolute structural safety."
    },
    {
      year: "2025",
      title: "The Contemporary Horizon",
      icon: <Building size={16} />,
      desc: "Launching premier Chennai spaces like Voora Beckford and Voora One Sea, defining new parameters of luxury residential architecture for modern families."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fades
      gsap.fromTo(
        ".legacy-fade",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.0, stagger: 0.15, ease: "power3.out" }
      );

      // Slide-in timeline blocks
      const blocks = gsap.utils.toArray(".timeline-block");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      // Animate line scale
      gsap.fromTo(
        ".timeline-prog-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: ".timeline-wrap",
            start: "top 40%",
            end: "bottom 60%",
            scrub: true
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="w-full min-h-screen py-32 px-6 flex flex-col items-center pt-[100px]">
      
      {/* Timeline page header */}
      <div className="max-w-3xl text-center mb-24 mt-12">
        <span className="legacy-fade text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
          Our Journey
        </span>
        <h1 className="legacy-fade font-serif text-4xl md:text-5xl text-[#1F2124] mb-6 font-extrabold">
          30+ Years of <span className="text-[#F9BA2F]">Progress</span>
        </h1>
        <p className="legacy-fade text-sm md:text-base text-[#6C757D] font-light leading-relaxed">
          Over three decades of executing building layouts with precision. Trace our evolution from our first residential masonry foundations in 1993 into one of Chennai's most trusted luxury developers.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="timeline-wrap w-full max-w-4xl relative text-left">
        
        {/* Core background timeline track line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-100 -translate-x-1/2 z-0" />
        <div className="timeline-prog-line absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#F9BA2F] -translate-x-1/2 z-0 scale-y-0" />

        <div className="space-y-20">
          {milestones.map((milestone, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div 
                key={milestone.year} 
                className="timeline-block flex flex-col md:flex-row items-start relative z-10 w-full"
              >
                
                {/* Year indicator node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-3 w-8 h-8 rounded-full bg-white border-2 border-[#F9BA2F] flex items-center justify-center text-[#F9BA2F] shadow-md z-20">
                  {milestone.icon}
                </div>

                {/* Left card spacing */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 md:pr-12 md:text-right ${isLeft ? "md:order-1" : "md:order-3 md:opacity-0 pointer-events-none select-none"}`}>
                  {isLeft && (
                    <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] inline-block text-left w-full">
                      <span className="font-serif text-[#F9BA2F] text-2xl font-black block mb-2">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-bold text-[#1F2124] mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-xs md:text-sm text-[#6C757D] font-light leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  )}
                </div>

                {/* Center spacing spacer */}
                <div className="w-12 hidden md:block md:order-2" />

                {/* Right card spacing */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 md:text-left ${!isLeft ? "md:order-3" : "md:order-1 hidden md:block md:opacity-0 pointer-events-none select-none"}`}>
                  {!isLeft && (
                    <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] inline-block text-left w-full">
                      <span className="font-serif text-[#F9BA2F] text-2xl font-black block mb-2">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-bold text-[#1F2124] mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-xs md:text-sm text-[#6C757D] font-light leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
