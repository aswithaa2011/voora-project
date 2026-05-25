import { useState } from "react";
import axios from "axios";
import { Compass, Phone, Mail, Send, CheckCircle } from "lucide-react";
import Magnetic from "../components/Magnetic";

export default function Conversation() {
  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    contact: "",
    feeling: "Corporate Contact Form", // Maintain Mongoose model mapping
    timeline: "Ongoing Request",       // Maintain Mongoose model mapping
    notes: ""
  });
  const [subject, setSubject] = useState("");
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

    if (!formData.clientName.trim() || !formData.email.trim()) {
      setError("Please fill in your Name and Email coordinates.");
      return;
    }

    setSubmitting(true);
    try {
      // Package subject into notes to maintain model schema compatibility
      const packagedNotes = `Subject: ${subject}\n\nMessage: ${formData.notes}`;
      const payload = {
        ...formData,
        notes: packagedNotes
      };

      const response = await axios.post("http://localhost:5000/api/enquiries", payload);
      if (response.data?.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setError(err.response?.data?.error || "A connection error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen py-32 px-6 flex flex-col items-center pt-[100px] bg-gray-50">
      
      {/* Header */}
      <div className="max-w-3xl text-center mb-16 mt-12">
        <span className="text-xs uppercase tracking-[0.2em] text-[#F9BA2F] font-bold block mb-3">
          Get In Touch
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-[#1F2124] mb-6 font-extrabold">
          Contact <span className="text-[#F9BA2F]">Us</span>
        </h1>
        <p className="text-sm md:text-base text-[#6C757D] font-light leading-relaxed">
          Have an enquiry about our upcoming developments or commercial facilities? Submit your coordinates below, or contact our corporate office directly.
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
        
        {/* Left Side: Address Info Cards */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex-grow">
            <h3 className="font-serif text-[#1F2124] text-lg font-bold mb-6 border-b border-gray-50 pb-2">
              Corporate Office
            </h3>
            <ul className="space-y-4 text-sm text-[#6C757D] font-light text-left">
              <li className="flex items-start gap-3">
                <Compass size={18} className="text-[#F9BA2F] mt-1 flex-shrink-0" />
                <span>
                  No. 28, Voora Towers,<br />
                  Nungambakkam High Road,<br />
                  Chennai - 600034
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#F9BA2F]" />
                <span>+91 44 2823 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#F9BA2F]" />
                <span>info@voora.co.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-100 p-8 md:p-12 rounded-3xl shadow-[0_10px_45px_rgba(0,0,0,0.03)] h-full text-left">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124] block mb-2">Name</label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124] block mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email Address"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124] block mb-2">Contact Number</label>
                    <input
                      type="tel"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      placeholder="Your Phone Number"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124] block mb-2">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Enquiry Subject"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#1F2124] block mb-2">Message</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Write your message here"
                    rows="5"
                    className="w-full bg-white border border-gray-200 rounded-md p-4 text-sm text-[#1F2124] outline-none focus:border-[#F9BA2F] transition-colors leading-relaxed font-light"
                  />
                </div>

                {error && (
                  <p className="text-xs uppercase tracking-widest text-[#E85C5C] font-semibold">
                    {error}
                  </p>
                )}

                <div className="pt-4">
                  <Magnetic range={20}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="text-xs uppercase tracking-widest bg-[#F9BA2F] text-white hover:bg-[#E0A620] px-8 py-4 rounded-md font-bold transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
                    >
                      {submitting ? "Sending..." : "Submit Request"} <Send size={12} />
                    </button>
                  </Magnetic>
                </div>

              </form>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={56} className="text-[#F9BA2F] mb-6 animate-pulse" />
                <h3 className="font-serif text-2xl text-[#1F2124] font-bold mb-4">
                  Enquiry Submitted Successfully
                </h3>
                <p className="text-sm text-[#6C757D] font-light leading-relaxed max-w-sm mb-8">
                  Thank you for contacting Voora. Our relationship executive will contact you at your email coordinates within 24 hours.
                </p>
                <Magnetic range={15}>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        clientName: "",
                        email: "",
                        contact: "",
                        feeling: "Corporate Contact Form",
                        timeline: "Ongoing Request",
                        notes: ""
                      });
                      setSubject("");
                    }}
                    className="text-xs uppercase tracking-widest text-[#F9BA2F] border border-[#F9BA2F]/30 hover:border-[#F9BA2F] px-6 py-3 rounded-md transition-colors"
                  >
                    Send Another Message
                  </button>
                </Magnetic>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
