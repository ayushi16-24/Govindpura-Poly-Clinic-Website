import { createContext, useContext, useEffect, useState } from "react";
import { getContent } from "../services/api";

const SiteContext = createContext({ content: null, loaded: false });

// Website ka text (clinic name, phone, timings...) ek baar fetch karke sab pages ko deta hai
export function SiteProvider({ children }) {
  const [content, setContent] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getContent()
      .then((data) => {
        if (data) {
          if (!data.phone || data.phone.includes("98765")) data.phone = "+91 96806 88509";
          if (!data.whatsapp || data.whatsapp.includes("98765")) data.whatsapp = "9680688509";
        }
        setContent(data);
      })
      .catch(() => setContent(null))
      .finally(() => setLoaded(true));
  }, []);

  // API na chale tab bhi basic fallback dikhe
  const safe = {
    clinicName: "Govindpura Poly Clinic",
    tagline: "Modern Allopathic Healthcare & Diagnostic Services",
    address: "Jhotwara, Jaipur",
    phone: "+91 96806 88509",
    whatsapp: "9680688509",
    ...(content || {}),
  };
  if (!safe.phone || safe.phone.includes("98765")) {
    safe.phone = "+91 96806 88509";
  }
  if (!safe.whatsapp || safe.whatsapp.includes("98765")) {
    safe.whatsapp = "9680688509";
  }
  return <SiteContext.Provider value={{ content: safe, loaded, setContent }}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
