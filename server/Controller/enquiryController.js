import Enquiry from "../model/Enquiry.js";

// @desc    Submit a new enquiry
// @route   POST /api/enquiries
// @access  Public
export const createEnquiry = async (req, res, next) => {
  try {
    const { feeling, timeline, clientName, email, contact, notes } = req.body;

    if (!feeling || !timeline || !clientName || !email) {
      return res.status(400).json({
        success: false,
        error: "Please provide all required fields: feeling, timeline, clientName, email."
      });
    }

    const enquiry = await Enquiry.create({
      feeling,
      timeline,
      clientName,
      email,
      contact,
      notes
    });

    res.status(201).json({
      success: true,
      message: "Your spatial enquiry has been registered in our archives. Our team will contact you shortly.",
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};
