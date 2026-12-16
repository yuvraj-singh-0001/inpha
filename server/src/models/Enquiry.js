import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 40,
      default: "",
    },
    audience: {
      type: String,
      trim: true,
      maxlength: 60,
      default: "Business / Organization",
    },
    service: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "General Enquiry",
    },
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
    sourcePage: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "/",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);
