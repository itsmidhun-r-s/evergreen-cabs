import { useState } from "react";
import car1 from "../assets/car1.jpeg";
import car2 from "../assets/car2.jpeg";
import car3 from "../assets/car3.jpeg";
import car4 from "../assets/car4.jpeg";
import car5 from "../assets/car5.jpeg";
import car6 from "../assets/car6.jpeg";
import car7 from "../assets/car7.jpeg";
import car8 from "../assets/car8.jpeg";
import car9 from "../assets/car9.jpeg";

const IMAGES = [
  { src: car1, label: "Innova Crysta — Wedding Decoration" },
  { src: car2, label: "Innova Crysta — Fleet Ready" },
  { src: car3, label: "Innova Crysta — Front View" },
  { src: car4, label: "Innova Crysta — Special Occasion" },
  { src: car5, label: "Toyota Innova — Official Trip" },
  { src: car6, label: "Cab Fleet — Nagercoil" },
  { src: car7, label: "Our Fleet on the Road" },
  { src: car8, label: "Premium Cab Service" },
  { src: car9, label: "Ever Green Cabs — Ready to Serve" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [hov, setHov] = useState(null);

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-title">
        <span>Gallery</span>
        <h2>Our Cab Collection</h2>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 20px",
      }}>
        {IMAGES.map((img, i) => (
          <div
            key={i}
            onClick={() => setLightbox(i)}
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(null)}
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              cursor: "zoom-in",
              position: "relative",
              aspectRatio: "4/3",
              boxShadow: hov === i
                ? "0 12px 32px rgba(0,0,0,0.2)"
                : "0 4px 14px rgba(0,0,0,0.1)",
              transform: hov === i ? "translateY(-4px)" : "none",
              transition: "all 0.25s ease",
            }}
          >
            <img
              src={img.src}
              alt={img.label}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                transform: hov === i ? "scale(1.06)" : "scale(1)",
                transition: "transform 0.35s ease",
                display: "block",
              }}
            />
            {/* Hover overlay */}
            <div style={{
              position: "absolute", inset: 0,
              background: hov === i ? "rgba(4,120,87,0.35)" : "rgba(0,0,0,0)",
              transition: "background 0.25s",
              display: "flex", alignItems: "flex-end",
            }}>
              {hov === i && (
                <div style={{
                  width: "100%",
                  background: "linear-gradient(0deg, rgba(4,120,87,0.9), transparent)",
                  padding: "14px 14px 12px",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: "600",
                  animation: "fadeUp 0.2s ease",
                }}>
                  🔍 {img.label}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.92)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999, padding: "20px",
            flexDirection: "column", gap: "16px",
          }}
        >
          <img
            src={IMAGES[lightbox].src}
            alt={IMAGES[lightbox].label}
            style={{
              maxWidth: "90vw", maxHeight: "80vh",
              borderRadius: "16px",
              boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              objectFit: "contain",
            }}
            onClick={e => e.stopPropagation()}
          />
          <div style={{ color: "#fff", fontWeight: "600", fontSize: "15px", textAlign: "center" }}>
            {IMAGES[lightbox].label}
          </div>

          {/* Prev / Next */}
          {[
            { dir: "prev", sym: "‹", pos: { left: "20px" } },
            { dir: "next", sym: "›", pos: { right: "20px" } },
          ].map(({ dir, sym, pos }) => (
            <button
              key={dir}
              onClick={e => {
                e.stopPropagation();
                setLightbox(dir === "prev"
                  ? (lightbox - 1 + IMAGES.length) % IMAGES.length
                  : (lightbox + 1) % IMAGES.length
                );
              }}
              style={{
                position: "fixed", top: "50%",
                transform: "translateY(-50%)",
                ...pos,
                background: "rgba(255,255,255,0.15)",
                color: "#fff", border: "2px solid rgba(255,255,255,0.3)",
                width: "48px", height: "48px",
                borderRadius: "50%", fontSize: "28px",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(4,120,87,0.7)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
            >{sym}</button>
          ))}

          {/* Close */}
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: "fixed", top: "20px", right: "20px",
              background: "rgba(255,255,255,0.15)", border: "none",
              color: "#fff", width: "40px", height: "40px",
              borderRadius: "50%", fontSize: "18px", cursor: "pointer",
            }}
          >✕</button>

          {/* Counter */}
          <div style={{
            position: "fixed", bottom: "20px", left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.6)", fontSize: "13px",
          }}>
            {lightbox + 1} / {IMAGES.length}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .gallery-grid-custom { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .gallery-grid-custom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

export default Gallery;