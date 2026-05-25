import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { Compass, X, CheckCircle, Scale, CalendarDays } from "lucide-react";
import Magnetic from "../components/Magnetic";

export default function Residential() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const urlFilter = searchParams.get("filter");

  const filters = [
    { label: "All Residences", key: "All" },
    { label: "Ongoing", key: "Residential Ongoing" },
    { label: "Upcoming", key: "Residential Upcoming" },
    { label: "Completed", key: "Residential Completed" }
  ];

  // Map URL query keys (e.g. ?filter=ongoing) to categories
  useEffect(() => {
    if (urlFilter) {
      if (urlFilter === "ongoing") setActiveFilter("Residential Ongoing");
      else if (urlFilter === "upcoming") setActiveFilter("Residential Upcoming");
      else if (urlFilter === "completed") setActiveFilter("Residential Completed");
    }
  }, [urlFilter]);

  // Fetch projects from backend API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/projects");
        if (response.data?.success) {
          // Filter to only include residential projects
          const resiOnly = response.data.data.filter(p => 
            p.category === "Residential Ongoing" || 
            p.category === "Residential Upcoming" || 
            p.category === "Residential Completed"
          );
          setProjects(resiOnly);
        }
      } catch (err) {
        console.error("Failed to load residential projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Filter projects list for rendering
  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const handleFilterClick = (key) => {
    setActiveFilter(key);
    // Clear search param to keep state clean
    setSearchParams({});
  };

  return (
    <div className="w-full min-h-screen py-32 px-6 flex flex-col items-center pt-[100px]">
      
      {/* Page header section */}
      <div className="max-w-3xl text-center mb-16 mt-12">
        <span className="text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3 animate-fadeIn">
          Luxury Living
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-[#1F2124] mb-6 font-extrabold leading-tight">
          Residential <span className="text-[#F9BA2F]">Landmarks</span>
        </h1>
        <p className="text-sm md:text-base text-[#6C757D] font-light leading-relaxed">
          From high-rise luxury apartments in Chennai's prime centers to premier sea-facing penthouses. Discover thoughtfully crafted spaces designed for comfort, luxury, and lifelong trust.
        </p>
      </div>

      {/* Sub-Filter buttons */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-4xl">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => handleFilterClick(f.key)}
            className={`text-xs uppercase tracking-widest px-6 py-3 rounded-md border font-bold transition-all duration-300 ${
              activeFilter === f.key
                ? "border-[#F9BA2F] bg-[#F9BA2F] text-white shadow-md"
                : "border-gray-200 text-[#6C757D] hover:text-[#1F2124] hover:border-gray-400 bg-white"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid displaying projects */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <span className="text-xs uppercase tracking-widest text-[#F9BA2F] animate-pulse">
            Fetching residential developments...
          </span>
        </div>
      ) : (
        <motion.div 
          layout
          className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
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
                    <span className="text-[9px] uppercase tracking-widest text-[#1F2124] font-bold">
                      {project.category.replace("Residential ", "")}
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
                      Details →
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
                        <span className="text-[9px] text-[#6C757D] uppercase tracking-widest block font-bold">Total Scale</span>
                        <span className="text-xs text-[#1F2124] font-medium">{selectedProject.sqft}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <CalendarDays className="text-[#F9BA2F] flex-shrink-0" size={16} />
                      <div>
                        <span className="text-[9px] text-[#6C757D] uppercase tracking-widest block font-bold">Target Completion</span>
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
                      Construction Highlights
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
                        Close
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
