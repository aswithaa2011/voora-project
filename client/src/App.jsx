import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Legacy from "./pages/Legacy";
import Spaces from "./pages/Spaces";
import Residential from "./pages/Residential";
import Commercial from "./pages/Commercial";
import Craft from "./pages/Craft";
import Conversation from "./pages/Conversation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EnquireModal from "./components/EnquireModal";

// Animation wrapper for pages
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full flex flex-col items-center flex-grow"
    >
      {children}
    </motion.div>
  );
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/legacy" element={<PageWrapper><Legacy /></PageWrapper>} />
        <Route path="/spaces" element={<PageWrapper><Spaces /></PageWrapper>} />
        <Route path="/residential" element={<PageWrapper><Residential /></PageWrapper>} />
        <Route path="/commercial" element={<PageWrapper><Commercial /></PageWrapper>} />
        <Route path="/craft" element={<PageWrapper><Craft /></PageWrapper>} />
        <Route path="/conversation" element={<PageWrapper><Conversation /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="w-full min-h-screen flex flex-col bg-white text-[#1F2124] relative overflow-x-hidden">
        {/* Minimal brand header */}
        <Navbar onEnquireClick={() => setIsEnquireModalOpen(true)} />

        {/* Dynamic page routes */}
        <AnimatedRoutes />

        {/* Fading brand footer */}
        <Footer />

        {/* Global Enquire Now popup modal */}
        <EnquireModal 
          isOpen={isEnquireModalOpen} 
          onClose={() => setIsEnquireModalOpen(false)} 
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
