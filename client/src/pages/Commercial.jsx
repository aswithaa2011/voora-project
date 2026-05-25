import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { Compass, X, CheckCircle, Scale, CalendarDays, Building2, ShieldAlert } from "lucide-react";
import Magnetic from "../components/Magnetic";

export default function Commercial() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  // Fetch projects from backend API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/projects");
        if (response.data?.success) {
          // Filter to only include Commercial projects
          const commOnly = response.data.data.filter(p => p.category === "Commercial");
          setProjects(commOnly);
        }
      } catch (err) {
        console.error("Failed to load commercial projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="w-full min-h-screen py-32 px-6 flex flex-col items-center pt-[100px]">
      
      {/* Page header section */}
      <div className="max-w-3xl text-center mb-16 mt-12 animate-fadeIn">
        <span className="text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
          Corporate Landmarks
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-[#1F2124] mb-6 font-extrabold leading-tight">
          Commercial <span className="text-[#F9BA2F]">Spaces</span>
        </h1>
        <p className="text-sm md:text-base text-[#6C757D] font-light leading-relaxed">
          State-of-the-art tech parks, grade-A corporate complexes, and retail environments optimized for Chennai's fast-scaling business sectors. Engineered for sustainability, structural precision, and corporate growth.
        </p>
      </div>

      {/* Grid displaying projects */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <span className="text-xs uppercase tracking-widest text-[#F9BA2F] animate-pulse">
            Assembling corporate structures...
          </span>
        </div>
      ) : projects.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center text-center max-w-md">
          <Building2 size={48} className="text-gray-300 mb-4" />
          <h3 className="font-serif text-lg font-bold text-[#1F2124] mb-2">No Commercial Projects</h3>
          <p className="text-xs text-[#6C757D] font-light">
            We are currently engineering landmark business suites and corporate headquarters in prime locations. Check back soon.
          </p>
        </div>
      ) : (
        <motion.div 
          layout
          className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project._id}
                onClick={() => setSelectedProject(project)}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden group shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col cursor-pointer hover:shadow-lg transition-shadow duration-300"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover zoom-hover-img"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur border border-gray-100 px-3 py-1 rounded-full">
                    <span className="text-[9px] uppercase tracking-widest text-[#1F2124] font-bold flex items-center gap-1">
                      <Building2 size={10} className="text-[#F9BA2F]" />
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 text-left flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg text-[#1F2124] font-bold mb-2 group-hover:text-[#F9BA2F] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-[#6C757D] font-light leading-relaxed mb-6">
                      {project.description.slice(0, 110)}...
                    </p>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-50 pt-4 text-[#6C757D] text-[10px]">
                    <span className="flex items-center gap-1 font-medium">
                      <Compass size={12} className="text-[#F9BA2F]" /> {project.location}
                    </span>
                    <button className="uppercase tracking-widest text-[#F9BA2F] font-bold group-hover:text-[#1F2124] transition-colors">
                      Lease Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Modal detail card */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm overflow-y-auto px-6 py-20 flex justify-center items-start"
          >
            <div className="bg-white max-w-4xl w-full text-left rounded-3xl p-6 md:p-12 relative shadow-2xl mt-12 border border-gray-100 animate-fadeInDown">
              
              {/* Close Button */}
              <div className="absolute top-6 right-6">
                <Magnetic range={20}>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 border border-gray-200 hover:border-gray-400 text-gray-500 hover:text-gray-900 rounded-full transition-colors bg-white"
                  >
                    <X size={18} />
                  </button>
                </Magnetic>
              </div>

              {/* Grid content inside modal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6 md:mt-0">
                {/* Visual panel */}
                <div>
                  <div className="rounded-2xl overflow-hidden shadow-md mb-6 border border-gray-100">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.name}
                      className="w-full h-auto object-cover"
                    />
                  </div>

                  <div className="bg-[#F8F9FA] p-6 rounded-2xl flex flex-col gap-4 border border-gray-100">
                    <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                      <Compass className="text-[#F9BA2F] flex-shrink-0" size={16} />
                      <div>
                        <span className="text-[9px] text-[#6C757D] uppercase tracking-widest block font-bold">Coordinates</span>
                        <span className="text-xs text-[#1F2124] font-medium">{selectedProject.coordinates}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                      <Scale className="text-[#F9BA2F] flex-shrink-0" size={16} />
                      <div>
                        <span className="text-[9px] text-[#6C757D] uppercase tracking-widest block font-bold">Total Floor Plate Area</span>
                        <span className="text-xs text-[#1F2124] font-medium">{selectedProject.sqft}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <CalendarDays className="text-[#F9BA2F] flex-shrink-0" size={16} />
                      <div>
                        <span className="text-[9px] text-[#6C757D] uppercase tracking-widest block font-bold">Lease / Handover Target</span>
                        <span className="text-xs text-[#1F2124] font-medium">{selectedProject.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative panel */}
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-1">
                      {selectedProject.category}
                    </span>
                    <h2 className="font-serif text-3xl text-[#1F2124] mb-6 font-extrabold">
                      {selectedProject.name}
                    </h2>
                    <p className="text-xs md:text-sm text-[#6C757D] font-light leading-relaxed mb-8">
                      {selectedProject.description}
                    </p>

                    <h4 className="text-xs uppercase tracking-widest text-[#1F2124] mb-4 border-b border-gray-100 pb-2 font-bold">
                      Corporate Specifications
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#6C757D] font-light">
                          <CheckCircle size={14} className="text-[#F9BA2F] mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 pt-6 border-t border-gray-50 flex gap-4">
                    <Magnetic range={20}>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="text-xs uppercase tracking-widest bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-6 py-3 rounded-md font-bold transition-colors"
                      >
                        Close Details
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
