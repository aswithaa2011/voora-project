import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, CheckCircle } from "lucide-react";
import axios from "axios";
import Magnetic from "./Magnetic";

export default function EnquireModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    clientName: "",
    contact: "",
    email: "",
    notes: "",
    feeling: "Serene",      // Mongoose model compatibility
    timeline: "Immediate"   // Mongoose model compatibility
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.clientName.trim() || !formData.contact.trim() || !formData.email.trim() || !formData.notes.trim()) {
      setError("Please fill in all fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post("http://localhost:5000/api/enquiries", formData);
      if (response.data?.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Popup enquiry submission failed:", err);
      setError(err.response?.data?.error || "A connection error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset state on close
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        clientName: "",
        contact: "",
        email: "",
        notes: "",
        feeling: "Serene",
        timeline: "Immediate"
      });
      setError("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-6"
        >
          {/* Backdrop click close */}
          <div className="absolute inset-0 cursor-default" onClick={handleClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-gray-100 w-full max-w-lg rounded-2xl relative shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden z-10 px-6 py-10 md:px-10 text-center"
          >
            {/* Close button icon */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 border border-gray-100 hover:border-gray-300 text-gray-400 hover:text-gray-900 rounded-full transition-colors bg-white cursor-pointer"
            >
              <X size={16} />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col text-left">
                {/* Title */}
                <h2 className="font-serif text-2xl md:text-3xl tracking-[0.05em] text-[#1F2124] font-extrabold text-center mb-8 border-b border-gray-50 pb-2">
                  ENQUIRE NOW
                </h2>

                <div className="space-y-5">
                  {/* Name field */}
                  <div>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleInputChange}
                      placeholder="Name*"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors font-light"
                    />
                  </div>

                  {/* Phone Number field */}
                  <div>
                    <input
                      type="tel"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      placeholder="Phone Number*"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors font-light"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email*"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors font-light"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Message*"
                      rows="3"
                      className="w-full bg-white border border-gray-200 rounded-md p-4 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors leading-relaxed font-light resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-[10px] uppercase tracking-widest text-[#E85C5C] font-bold mt-4 text-center">
                    {error}
                  </p>
                )}

                {/* Submit button */}
                <div className="mt-8 flex justify-center">
                  <Magnetic range={15}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="text-xs uppercase tracking-widest bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-8 py-3.5 rounded-md font-bold transition-all shadow-md disabled:opacity-50 cursor-pointer w-full md:w-auto"
                    >
                      {submitting ? "Submitting..." : "Submit Now"}
                    </button>
                  </Magnetic>
                </div>

                {/* Reach Us bottom label */}
                <div className="mt-8 text-center text-xs md:text-sm font-serif font-black tracking-wide text-[#1F2124]/80">
                  REACH US : +91 72992 22115
                </div>
              </form>
            ) : (
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <CheckCircle size={48} className="text-[#F9BA2F] mb-6 animate-pulse" />
                <h3 className="font-serif text-2xl text-[#1F2124] font-bold mb-4">
                  Request Registered
                </h3>
                <p className="text-xs text-[#6C757D] font-light leading-relaxed max-w-xs mb-8">
                  Your coordinates have been registered in our archives. A Voora relationship executive will connect with you shortly.
                </p>
                <Magnetic range={15}>
                  <button
                    onClick={handleClose}
                    className="text-xs uppercase tracking-widest bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-6 py-3 rounded-md font-bold transition-colors cursor-pointer"
                  >
                    Close Modal
                  </button>
                </Magnetic>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
