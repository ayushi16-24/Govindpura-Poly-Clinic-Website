// OPTIONAL: sirf design preview ke liye NAKLI sample data daalta hai.
//   npm run seed:sample          -> sample data add
//   npm run seed:sample:remove   -> sample data hata do
// Har sample record ke naam mein "[SAMPLE]" likha hota hai.
// Real website publish karne se pehle ise zaroor remove karein.
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Doctor from "../models/Doctor.js";
import Service from "../models/Service.js";
import Review from "../models/Review.js";

const TAG = "[SAMPLE]";
const remove = process.argv.includes("--remove");

const run = async () => {
  await connectDB();
  const re = /^\[SAMPLE\]/;
  if (remove) {
    const d = await Doctor.deleteMany({ name: re });
    const s = await Service.deleteMany({ title: re });
    const r = await Review.deleteMany({ patientName: re });
    console.log(`Removed: ${d.deletedCount} doctors, ${s.deletedCount} services, ${r.deletedCount} reviews`);
  } else {
    await Doctor.create([
      { name: `${TAG} Dr. R. K. Sharma`, specialization: "General Physician (Allopathy)", qualification: "MBBS, MD (General Medicine)", experience: 12, availability: "Mon - Sat: 10:00 AM - 2:00 PM, 5:00 PM - 8:00 PM" },
      { name: `${TAG} Dr. Sunita Verma`, specialization: "Consultant Physician", qualification: "MBBS", experience: 8, availability: "Mon - Sat: 4:00 PM - 8:00 PM" },
    ]);
    await Service.create([
      { title: `${TAG} General Medicine (OPD)`, description: "Modern allopathic treatment for viral fevers, infections, hypertension, diabetes, and acute illnesses.", icon: "+" },
      { title: `${TAG} Life Care Diagnostic Lab`, description: "Routine and specialized blood tests, pathology screening, lipid profile, and blood sugar tests.", icon: "+" },
      { title: `${TAG} Preventive Healthcare & Checkups`, description: "Routine physical examinations, blood pressure monitoring, and personalized wellness counseling.", icon: "+" },
    ]);
    await Review.create([
      { patientName: `${TAG} Patient`, rating: 5, comment: "Ye sirf design preview ke liye sample review hai.", isApproved: true },
    ]);
    console.log("Sample data add ho gaya. Publish se pehle `npm run seed:sample:remove` chalayein.");
  }
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
