import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Project name is required"],
    trim: true,
  },
  feeling: {
    type: String,
    required: [true, "Feeling filter is required"],
    enum: ["Serene", "Bold", "Intimate", "Monumental"],
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: ["Residential Ongoing", "Residential Upcoming", "Residential Completed", "Commercial"],
    default: "Residential Ongoing",
  },
  location: {
    type: String,
    required: [true, "Location is required"],
  },
  coordinates: {
    type: String,
    default: "13.0827° N, 80.2707° E", // Default Chennai coordinates
  },
  year: {
    type: Number,
    required: [true, "Completion year is required"],
  },
  sqft: {
    type: String,
    required: [true, "Total square footage is required"],
  },
  description: {
    type: String,
    required: [true, "Architectural narrative is required"],
  },
  details: {
    type: [String],
    default: [],
  },
  image: {
    type: String,
    required: [true, "Image URL or data is required"],
  }
}, {
  timestamps: true
});

const Project = mongoose.model("Project", projectSchema);
export default Project;
