import { useState } from "react";
import { Link } from "react-router-dom";
import { useSite } from "../context/SiteContext.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Glyph, { PhoneIcon, CrossIcon } from "../components/Icons.jsx";
import FacilityCard from "../components/FacilityCard.jsx";
import ImageLightbox from "../components/ImageLightbox.jsx";
import { approachPoints, commitments, mission, vision, facilities, patientCare } from "../config/clinicInfo.js";

export default function About() {
  const { content } = useSite();
  const [previewFacility, setPreviewFacility] = useState(null);
  return (
    <>
      <PageHeader title={`About ${content.clinicName}`} subtitle={content.tagline || content.address} />

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7 reveal">
              <span className="eyebrow">Clinic introduction</span>
              <h2 className="section-title">Who we are</h2>
              <p className="prose">
                {content.aboutText ||
                  `${content.clinicName} is located in ${content.address}. We provide trusted allopathic healthcare, physician consultations, laboratory diagnostics, and follow-up care for patients of all ages, with a focus on evidence-based medicine and respectful service.`}
              </p>
            </div>
            <div className="col-lg-5 reveal">
              <div className="who-we-are-image-card">
                <img
                  src="/images/life-care-lab.jpg"
                  alt="Life Care Laboratory - Govindpura Poly Clinic"
                  className="who-we-are-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-alt">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 reveal">
              <div className="mv-card">
                <div className="mv-card-img-wrap">
                  <img src="/images/mission.jpg" alt="Doctor consultation at Govindpura Poly Clinic - Our Mission" className="mv-card-img" />
                </div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="glyph-box"><Glyph name="target" /></span>
                  <h3 className="m-0">Our mission</h3>
                </div>
                <p>{mission}</p>
              </div>
            </div>
            <div className="col-md-6 reveal">
              <div className="mv-card">
                <div className="mv-card-img-wrap">
                  <img src="/images/vision.jpg" alt="Doctor consulting patient at Govindpura Poly Clinic - Our Vision" className="mv-card-img vision-img" />
                </div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="glyph-box"><Glyph name="star" /></span>
                  <h3 className="m-0">Our vision</h3>
                </div>
                <p>{vision}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare approach */}
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Our healthcare approach</span>
            <h2>How we look after you</h2>
            <p>Our approach is built around listening, clear explanations and continuity of care.</p>
          </div>
          <div className="row g-4">
            {approachPoints.map((p) => (
              <div className="col-md-6 col-lg-4 reveal" key={p.title}>
                <div className="approach-card">
                  <span className="glyph-box"><Glyph name={p.icon} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section section-alt">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5 reveal">
              <span className="eyebrow">Our commitment to patients</span>
              <h2 className="section-title">What you can always count on</h2>
            </div>
            <div className="col-lg-7 reveal">
              <ul className="care-list">
                {commitments.map((c) => (
                  <li key={c}><Glyph name="check" /><div><span>{c}</span></div></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & patient care */}
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Facilities and patient care</span>
            <h2>Built for comfort and convenience</h2>
          </div>
          <div className="row g-4 mb-5">
            {facilities.map((f) => (
              <div className="col-md-6 col-lg-4 reveal" key={f.title}>
                <FacilityCard
                  facility={f}
                  onPreview={(item) => setPreviewFacility(item)}
                />
              </div>
            ))}
          </div>

          {/* 24/7 Emergency Services Showcase */}
          <div className="emergency-feature-card reveal mb-5">
            <div className="row g-0 align-items-stretch">
              <div className="col-lg-5 emergency-img-col">
                <div
                  className="emergency-img-box"
                  onClick={() =>
                    setPreviewFacility({
                      src: "/images/emergency-services.jpg",
                      title: "24/7 Emergency Services",
                      caption: "Govindpura Poly Clinic - 24/7 Emergency Care & Immediate Medical Attention",
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewFacility({
                        src: "/images/emergency-services.jpg",
                        title: "24/7 Emergency Services",
                        caption: "Govindpura Poly Clinic - 24/7 Emergency Care & Immediate Medical Attention",
                      });
                    }
                  }}
                  title="Click to view full photo"
                >
                  <img
                    src="/images/emergency-services.jpg"
                    alt="Govindpura Poly Clinic 24/7 Emergency Services"
                    className="emergency-banner-img"
                    loading="lazy"
                  />
                  <div className="emergency-img-overlay">
                    <span className="emergency-pulse-badge">
                      <span className="emergency-pulse-dot" /> 24/7 Emergency Care Allowed
                    </span>
                    <span className="emergency-zoom-pill">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 8v6M8 11h6" />
                      </svg>
                      View photo
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-7 emergency-info-col">
                <div className="emergency-info-inner">
                  <div className="emergency-tag-row">
                    <span className="emergency-pill-tag">
                      <CrossIcon width={13} height={13} />
                      Emergency Medical Care
                    </span>
                    <span className="emergency-status-tag">24/7 Always Open</span>
                  </div>

                  <h3 className="emergency-heading">
                    Every Patient’s Health & Life Is Our Utmost Responsibility
                  </h3>

                  <p className="emergency-lead-text">
                    Medical emergencies can happen unexpectedly at any hour, and when they do, immediate medical intervention saves lives. At Govindpura Poly Clinic, we consider every patient our highest responsibility and stand by them with unwavering dedication.
                  </p>

                  <p className="emergency-body-text">
                    Whether facing acute health distress, sudden trauma, severe infections, or respiratory crisis, our clinic is always ready and fully equipped to assist you. Our experienced medical staff and doctors provide prompt triage, immediate first-aid, day-care observation beds with IV fluids, and vital stabilization around the clock to guide you safely through critical moments.
                  </p>

                  <div className="emergency-features-grid">
                    <div className="emergency-feat-item">
                      <span className="feat-check">✓</span>
                      <div>
                        <strong>Immediate Triage & Fast Action</strong>
                        <span>Zero delay for emergency cases with priority medical examination.</span>
                      </div>
                    </div>
                    <div className="emergency-feat-item">
                      <span className="feat-check">✓</span>
                      <div>
                        <strong>Day-Care Beds & IV Drips</strong>
                        <span>Clean observation beds, oxygen support, wound dressing & vitals monitoring.</span>
                      </div>
                    </div>
                    <div className="emergency-feat-item">
                      <span className="feat-check">✓</span>
                      <div>
                        <strong>Always Helpful & Dependable</strong>
                        <span>Experienced doctors and caring clinical staff standing by your family.</span>
                      </div>
                    </div>
                  </div>

                  <div className="emergency-buttons-row">
                    {content.phone && (
                      <a href={`tel:${content.phone}`} className="btn-emergency-main">
                        <PhoneIcon width={16} height={16} />
                        Call Emergency Helpline: {content.phone}
                      </a>
                    )}
                    <Link to="/contact" className="btn-emergency-sec">
                      Clinic Directions & Location &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row g-4">
            {patientCare.map((c) => (
              <div className="col-md-6 reveal" key={c.title}>
                <div className="care-item">
                  <Glyph name="check" />
                  <div><strong>{c.title}</strong><span>{c.text}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Ready to visit?</h2>
              <p>Send an appointment request and our team will confirm your time.</p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/appointment" className="btn-gp">Book an appointment</Link>
              <Link to="/doctors" className="btn-ghost-light">Meet our doctors</Link>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        image={previewFacility}
        onClose={() => setPreviewFacility(null)}
      />
    </>
  );
}
