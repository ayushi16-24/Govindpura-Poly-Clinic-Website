import mongoose from "mongoose";
import SiteContent from "../models/SiteContent.js";
import pick from "../utils/pick.js";

const FIELDS = [
  "clinicName", "tagline", "heroTitle", "heroSubtitle", "aboutText", "address",
  "phone", "email", "whatsapp", "timings", "mapEmbedUrl", "mapLink",
];

const DEFAULT_CONTENT = {
  key: "main",
  clinicName: "Govindpura Poly Clinic",
  tagline: "Modern Allopathic Healthcare & Diagnostic Services",
  heroTitle: "Govindpura Poly Clinic",
  heroSubtitle: "Comprehensive Allopathic Care & Diagnostics in Jhotwara, Jaipur",
  aboutText: "Welcome to Govindpura Poly Clinic in Jhotwara, Jaipur. We provide trusted allopathic healthcare, outpatient medical consultations, pathology and diagnostic laboratory services, and dedicated family medical care in a clean, modern, and compassionate environment.",
  address: "Jhotwara, Jaipur",
  phone: "+91 96806 88509",
  whatsapp: "9680688509",
  email: "info@govindpuraclinic.com",
  timings: "Mon - Sat: 9:00 AM - 8:00 PM | Sun: 9:00 AM - 1:00 PM",
  mapEmbedUrl: "",
  mapLink: "",
};

// Content document nahi hai to defaults ke saath bana deta hai
const getOrCreate = async () => {
  if (mongoose.connection.readyState !== 1) {
    return DEFAULT_CONTENT;
  }
  let doc = await SiteContent.findOne({ key: "main" });
  if (!doc) {
    doc = await SiteContent.create({ key: "main", ...DEFAULT_CONTENT });
  } else if (!doc.phone || doc.phone.includes("98765")) {
    doc.phone = "+91 96806 88509";
    if (!doc.whatsapp || doc.whatsapp.includes("98765")) {
      doc.whatsapp = "9680688509";
    }
    await doc.save();
  }
  return doc;
};

// Public: GET /api/content
export const getContent = async (req, res) => {
  const content = await getOrCreate();
  const data = content.toObject ? content.toObject() : { ...content };
  if (!data.phone || data.phone.includes("98765")) {
    data.phone = "+91 96806 88509";
  }
  if (!data.whatsapp || data.whatsapp.includes("98765")) {
    data.whatsapp = "9680688509";
  }
  res.json({ success: true, data });
};

// Admin: PUT /api/admin/content
export const updateContent = async (req, res) => {
  await getOrCreate();
  const content = await SiteContent.findOneAndUpdate({ key: "main" }, pick(req.body, FIELDS), {
    new: true,
    runValidators: true,
  });
  res.json({ success: true, data: content });
};
