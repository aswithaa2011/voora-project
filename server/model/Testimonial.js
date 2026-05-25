import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
  quote: {
    type: String,
    required: [true, "Quote content is required"],
    trim: true,
  },
  author: {
    type: String,
    required: [true, "Author name is required"],
    trim: true,
  },
  designation: {
    type: String,
    required: [true, "Designation or title is required"],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, "Year is required"],
  }
}, {
  timestamps: true
});

const Testimonial = mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
