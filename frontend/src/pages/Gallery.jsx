import { useState } from "react";
import useFetch from "../hooks/useFetch.js";
import { getGallery } from "../services/api";
import PageHeader from "../components/PageHeader.jsx";
import ImageLightbox from "../components/ImageLightbox.jsx";

const DEFAULT_CLINIC_PHOTOS = [
  {
    _id: "fac-emergency",
    imageUrl: "/images/emergency-services.jpg",
    caption: "24/7 Emergency Medical Services & Immediate Patient Care",
    tag: "24/7 Emergency",
  },
  {
    _id: "fac-1",
    imageUrl: "/images/facility-lab.jpg",
    caption: "Life Care Diagnostic Lab - In-house Pathology & Sample Collection",
    tag: "Pathology Lab",
  },
  {
    _id: "fac-2",
    imageUrl: "/images/facility-beds.jpg",
    caption: "Day-Care & Observation Beds with IV Drip Facilities",
    tag: "Observation Ward",
  },
  {
    _id: "fac-3",
    imageUrl: "/images/facility-waiting-area.jpg",
    caption: "Patient Waiting Lounge & Reception Desk",
    tag: "Waiting Area",
  },
  {
    _id: "fac-4",
    imageUrl: "/images/clinic-hero.jpeg",
    caption: "Govindpura Poly Clinic Exterior & Entrance",
    tag: "Clinic Exterior",
  },
  {
    _id: "fac-5",
    imageUrl: "/images/mission.jpg",
    caption: "Doctor Consultation & Examination Room",
    tag: "Consultation Room",
  },
  {
    _id: "fac-6",
    imageUrl: "/images/vision.jpg",
    caption: "Doctor Patient Consultation & Prescription Desk",
    tag: "Medical Care",
  },
];

export default function Gallery() {
  const { data: dbImages, loading } = useFetch(getGallery);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  // If DB images exist, use them; otherwise use default clinic & facility photos
  const displayImages = dbImages && dbImages.length > 0 ? dbImages : DEFAULT_CLINIC_PHOTOS;

  return (
    <>
      <PageHeader title="Clinic gallery" subtitle="A real look inside our clinic, facilities, and care spaces." />
      <section className="section">
        <div className="container">
          {loading ? (
            <p>Loading clinic photos...</p>
          ) : (
            <div className="gallery-grid">
              {displayImages.map((img) => (
                <figure
                  key={img._id}
                  className="gallery-item-card"
                  onClick={() => setPreviewPhoto(img)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewPhoto(img);
                    }
                  }}
                  title="Click to view full photo"
                >
                  <div className="gallery-img-wrap">
                    <img src={img.imageUrl} alt={img.caption || "Clinic photo"} loading="lazy" />
                    {img.tag && <span className="facility-badge">{img.tag}</span>}
                  </div>
                  {img.caption && <figcaption>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <ImageLightbox
        image={
          previewPhoto
            ? {
                src: previewPhoto.imageUrl,
                title: previewPhoto.tag || "Clinic Photo",
                caption: previewPhoto.caption,
              }
            : null
        }
        onClose={() => setPreviewPhoto(null)}
      />
    </>
  );
}
