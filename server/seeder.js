import Project from "./model/Project.js";
import Testimonial from "./model/Testimonial.js";

const initialProjects = [
  {
    name: "Voora Beckford",
    feeling: "Intimate",
    category: "Residential Ongoing",
    location: "Nungambakkam, Chennai",
    coordinates: "13.0601° N, 80.2410° E",
    year: 2025,
    sqft: "95,000 sq ft",
    description: "Voora Beckford offers ultra-luxury apartments in Nungambakkam, Chennai. Meticulously designed with high-end marble flooring, double-height entrance lobbies, and advanced safety features, it provides a quiet sanctuary of luxury.",
    details: ["Premium marble flooring", "Double-height grand entrance lobby", "Advanced home automation systems", "3-tier security parameters"],
    image: "https://voora.co.in/wp-content/uploads/al_opt_content/IMAGE/voora.co.in/wp-content/uploads/2025/09/why-apartments-are-better-than-houses.webp.bv_resized_ipad.webp.bv.webp?bv_host=voora.co.in"
  },
  {
    name: "Voora One Sea",
    feeling: "Serene",
    category: "Residential Ongoing",
    location: "ECR, Chennai",
    coordinates: "12.8465° N, 80.2415° E",
    year: 2026,
    sqft: "120,000 sq ft",
    description: "Opulent sea-facing apartments in ECR. Features breathtaking floor-to-ceiling glass facades overlooking the Bay of Bengal, private wooden sky decks, and infinity plunge pools designed to harmonize with the ocean breeze.",
    details: ["Panoramic ocean vistas", "Private deck with plunge pool", "Double-glazed acoustic windows", "Exclusive clubhouse access"],
    image: "https://voora.co.in/wp-content/uploads/al_opt_content/IMAGE/voora.co.in/wp-content/uploads/2025/09/Is-ECR-in-Chennai-Developing.webp.bv_resized_ipad.webp.bv.webp?bv_host=voora.co.in"
  },
  {
    name: "Voora Agastya",
    feeling: "Serene",
    category: "Residential Upcoming",
    location: "Adyar, Chennai",
    coordinates: "13.0063° N, 80.2574° E",
    year: 2027,
    sqft: "80,000 sq ft",
    description: "An upcoming architectural marvel in Adyar. Crafted around the ideals of natural daylighting, green garden terraces, and sustainable concrete geometries.",
    details: ["Integrated garden balconies", "Acoustic wood ceilings", "Rainwater reflection pond", "Solar energy backup grids"],
    image: "https://voora.co.in/wp-content/uploads/al_opt_content/IMAGE/voora.co.in/wp-content/uploads/2025/09/why-apartments-are-better-than-houses.webp.bv_resized_ipad.webp.bv.webp?bv_host=voora.co.in"
  },
  {
    name: "Voora Westside",
    feeling: "Bold",
    category: "Residential Completed",
    location: "Ramapuram, Chennai",
    coordinates: "13.0232° N, 80.1770° E",
    year: 2023,
    sqft: "115,000 sq ft",
    description: "Voora Westside presents modern premium apartments in Ramapuram. Blends contemporary steel design elements with high-utility facilities tailored for working professionals and modern families.",
    details: ["Landscaped rooftop garden", "Fully equipped gymnasium", "Children play arena", "Integrated solar energy grid"],
    image: "https://voora.co.in/wp-content/uploads/al_opt_content/IMAGE/voora.co.in/wp-content/uploads/2025/09/why-apartments-are-better-than-houses.webp.bv_resized_ipad.webp.bv.webp?bv_host=voora.co.in"
  },
  {
    name: "Voora Ocean's 27",
    feeling: "Monumental",
    category: "Residential Completed",
    location: "Tondiarpet, Chennai",
    coordinates: "13.1250° N, 80.2925° E",
    year: 2024,
    sqft: "85,000 sq ft",
    description: "Premium flats in Tondiarpet with open layout architecture, private balconies, and proximity to major commercial avenues. Built for permanence and community living.",
    details: ["Anti-skid structural tiles", "Rainwater storage facilities", "Covered vehicle parking slots", "24/7 power backup support"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
  },
  {
    name: "Voora Tech Edge",
    feeling: "Bold",
    category: "Commercial",
    location: "OMR, Chennai",
    coordinates: "12.9279° N, 80.2312° E",
    year: 2026,
    sqft: "320,000 sq ft",
    description: "State-of-the-art commercial tech park on OMR. Optimized for multi-national corporate headquarters with LEED-certified environmental configurations and smart HVAC air systems.",
    details: ["LEED-certified structural parameters", "Advanced climate control louvers", "Dedicated corporate boardrooms", "Spacious open-office grids"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200"
  }
];

const initialTestimonials = [
  {
    quote: "Voora has re-established how we think of spaces in Chennai. They don't just stack concrete; they orchestrate light and air with profound architectural poetry.",
    author: "Ar. Vivek Nair",
    designation: "Principal Architect, Studio Spatial",
    year: 2024
  },
  {
    quote: "Living in Voora Beckford feels like a sensory retreat. The noise of Nungambakkam completely disappears once you step past the threshold.",
    author: "Meera Krishnan",
    designation: "Resident, Voora Beckford",
    year: 2023
  },
  {
    quote: "The level of finish, from the polished marble floors to the custom hardware detailing, shows an uncompromising commitment to timeless materials.",
    author: "S. Raghavan",
    designation: "Structural Consultant",
    year: 2025
  }
];

export const seedDatabase = async () => {
  try {
    // Delete existing to ensure clean slate matching Voora.co.in UI
    await Project.deleteMany({});
    await Testimonial.deleteMany({});

    await Project.insertMany(initialProjects);
    console.log("Database seeded successfully with official Voora projects.");

    await Testimonial.insertMany(initialTestimonials);
    console.log("Database seeded successfully with testimonials.");
  } catch (error) {
    console.error("Failed to seed database:", error.message);
  }
};
