import Glyph from "./Icons.jsx";

export default function FacilityCard({ facility, onPreview }) {
  const hasImage = Boolean(facility.image);

  return (
    <article className={`facility-card ${hasImage ? "has-image" : ""}`}>
      {hasImage && (
        <div
          className="facility-card-img-wrap"
          onClick={() => onPreview && onPreview(facility)}
          role={onPreview ? "button" : undefined}
          tabIndex={onPreview ? 0 : undefined}
          onKeyDown={(e) => {
            if (onPreview && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onPreview(facility);
            }
          }}
          title={onPreview ? `View ${facility.title} photo` : undefined}
        >
          <img
            src={facility.image}
            alt={facility.title}
            className={`facility-card-img ${facility.imgClass || ""}`}
            loading="lazy"
          />
          {facility.tag && <span className="facility-badge">{facility.tag}</span>}
          {onPreview && (
            <span className="facility-view-btn" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="M11 8v6M8 11h6" />
              </svg>
              View photo
            </span>
          )}
        </div>
      )}
      <div className="facility-card-body">
        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="glyph-box">
            <Glyph name={facility.icon} />
          </span>
          <h3 className="m-0">{facility.title}</h3>
        </div>
        <p>{facility.text}</p>
      </div>
    </article>
  );
}
