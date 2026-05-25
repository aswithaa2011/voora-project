import express from "express";
import { getProjects, getProjectById } from "../Controller/projectController.js";
import { createEnquiry } from "../Controller/enquiryController.js";
import { getTestimonials } from "../Controller/testimonialController.js";

const router = express.Router();

// Project routes
router.get("/projects", getProjects);
router.get("/projects/:id", getProjectById);

// Enquiry route
router.post("/enquiries", createEnquiry);

// Testimonial routes
router.get("/testimonials", getTestimonials);

export default router;
