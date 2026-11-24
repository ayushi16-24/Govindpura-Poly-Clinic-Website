import { useEffect } from "react";

export default function ImageLightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="facility-lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="facility-lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="facility-lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          &times;
        </button>
        <div className="facility-lightbox-img-wrap">
          <img
            src={image.src || image.imageUrl || image.image}
            alt={image.alt || image.title || "Facility photo"}
            className="facility-lightbox-img"
          />
        </div>
        {(image.title || image.caption || image.text) && (
          <div className="facility-lightbox-info">
            {image.tag && <span className="facility-badge mb-2 d-inline-block">{image.tag}</span>}
            {image.title && <h4>{image.title}</h4>}
            {(image.caption || image.text) && <p>{image.caption || image.text}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
