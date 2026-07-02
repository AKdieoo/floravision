"use client";
import { useState } from "react";
import SectionTitle from "./SectionTitle";

const slides = [
  {
    id: 1,
    title: "We Have Small And Best O2 Plants Collection's",
    description1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
    image: "/plant-aglaonema.png",
  },
  {
    id: 2,
    title: "We Have Small And Best O2 Plants Collection's",
    description1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
    image: "/plant-aglaonema.png",
  },
  {
    id: 3,
    title: "We Have Small And Best O2 Plants Collection's",
    description1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
    image: "/plant-aglaonema.png",
  },
  {
    id: 4,
    title: "We Have Small And Best O2 Plants Collection's",
    description1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
    image: "/plant-aglaonema.png",
  },
];

export default function O2Plants() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="py-20 px-6 md:px-12" style={{ background: "#0f1f0f" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Our Best o2</SectionTitle>

        {/* Main Card — Figma: radius 92px, border 3px gradient, bg #FFFFFF 5% */}
        <div
          style={{
            position: "relative",
            borderRadius: "60px",
            background: "rgba(255,255,255,0.05)",
            border: "2px solid rgba(255,255,255,0.15)",
            overflow: "visible",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            minHeight: "400px",
            marginTop: "40px",
          }}
        >
          {/* Plant Image — overflows left, like Figma */}
          <div
            style={{
              flex: "0 0 auto",
              width: "clamp(280px, 38%, 460px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "-20px",
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: "100%",
                maxWidth: "460px",
                objectFit: "contain",
                filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
                transition: "opacity 0.3s ease",
              }}
            />
          </div>

          {/* Content */}
          <div style={{ flex: 1, padding: "40px 48px 40px 24px" }}>
            <h3
              style={{
                fontSize: "clamp(18px, 2vw, 26px)",
                fontWeight: "700",
                color: "#FFFFFF",
                marginBottom: "20px",
                lineHeight: 1.3,
              }}
            >
              {slide.title}
            </h3>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#8aab8a",
                marginBottom: "16px",
              }}
            >
              {slide.description1}
            </p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#8aab8a",
                marginBottom: "32px",
              }}
            >
              {slide.description2}
            </p>

            {/* Controls Row */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {/* Explore button — Figma: white border, transparent bg */}
              <button
                style={{
                  padding: "10px 28px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.6)",
                  background: "transparent",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.1)"}
                onMouseLeave={(e) => e.target.style.background = "transparent"}
              >
                Explore
              </button>

              {/* Prev / Counter / Next */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginLeft: "auto" }}>
                <button
                  onClick={prev}
                  aria-label="Previous"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "transparent",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <span style={{ color: "#8aab8a", fontSize: "13px", minWidth: "40px", textAlign: "center" }}>
                  {String(current + 1).padStart(2, "0")}/
                  <span style={{ color: "#4a6a4a" }}>{String(slides.length).padStart(2, "0")}</span>
                </span>

                <button
                  onClick={next}
                  aria-label="Next"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "transparent",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dot indicators */}
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === current ? "28px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background: i === current ? "#c8e63c" : "#2a3f2a",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}