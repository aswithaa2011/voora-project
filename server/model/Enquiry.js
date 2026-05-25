import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  feeling: {
    type: String,
    required: [true, "Spatial style choice is required"],
  },
  timeline: {
    type: String,
    required: [true, "Temporal horizon is required"],
  },
  clientName: {
    type: String,
    required: [true, "Client name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Contact email is required"],
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email address"],
  },
  contact: {
    type: String,
    trim: true,
  },
  notes: {
    type: String,
    trim: true,
  }
}, {
  timestamps: true
});

const Enquiry = mongoose.model("Enquiry", enquirySchema);
export default Enquiry;
