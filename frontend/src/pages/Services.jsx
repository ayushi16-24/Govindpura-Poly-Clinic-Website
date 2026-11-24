import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { getServices } from "../services/api";
import PageHeader from "../components/PageHeader.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

const fallbackServices = [
  {
    title: "General Allopathic Medicine & OPD",
    points: [
      "Consultations for acute fevers, viral infections, cough & respiratory issues",
      "Management of chronic conditions: Hypertension, Diabetes, Thyroid",
      "Gastrointestinal disorders, joint pains, and seasonal illnesses",
      "Evidence-based clinical diagnosis and prescription therapy"
    ]
  },
  {
    title: "Diagnostic & Laboratory Testing",
    points: [
      "Life Care Laboratory tie-up for certified pathology tests",
      "Complete Blood Count (CBC), Blood Sugar & HbA1c screening",
      "Lipid profile, liver & kidney function tests (LFT / KFT)",
      "Urine examination, infection tests, and annual wellness profiles"
    ]
  },
  {
    title: "Preventive & Family Healthcare",
    points: [
      "Routine vitals check-up, ECG, and blood pressure monitoring",
      "Nebulization, wound dressing, first aid, and basic clinical procedures",
      "Preventive health check-ups and medical counseling for all age groups",
      "Follow-up reviews and long-term medication management"
    ]
  }
];

export default function Services() {
  const { data: services, loading, error } = useFetch(getServices);

  return (
    <>
      <PageHeader
        title="Medical Services"
        subtitle="Comprehensive healthcare services for you and your family."
      />

      <section className="section">
        <div className="container">
          {loading ? (
            <p>Loading services...</p>
          ) : error ? (
            <EmptyState title="Services could not be loaded">
              Please refresh the page or call the clinic.
            </EmptyState>
          ) : services && services.length > 0 ? (
            <div className="row g-4">
              {services.map((service) => (
                <div
                  className="col-md-6 col-lg-4 reveal"
                  key={service._id}
                >
                  <ServiceCard service={service} showBook={true} />
                </div>
              ))}
            </div>
          ) : (
            <div className="row g-4">
              {fallbackServices.map((service, index) => (
                <div
                  className="col-md-6 col-lg-4 reveal"
                  key={index}
                >
                  <div className="service-card h-100 p-4">
                    <h3>{service.title}</h3>
                    <ul className="mt-3">
                      {service.points.map((point, i) => (
                        <li key={i} className="mb-2">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Not sure which service you need?</h2>
              <p>
                Send us a message through the enquiry form,
                or book an appointment and mention your concern.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <Link to="/appointment" className="btn-gp">
                Book an appointment
              </Link>

              <Link to="/contact" className="btn-ghost-light">
                Send an enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
