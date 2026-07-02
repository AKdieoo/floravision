"use client";
import { useState } from "react";

export default function HeroBanner() {
  const [slide, setSlide] = useState(0);

  return (
    <section className="w-full pt-32 pb-20 px-6 md:px-12">
      <div className="relative max-w-7xl mx-auto">
        {/* Heading + subtext + CTAs */}
        <div className="max-w-xl">
          <h1
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 700,
              fontSize: "64px",
              lineHeight: 1.05,
              color: "#FFFFFF",
            }}
          >
            Earth&apos;s Exhale
          </h1>

          <p
            className="mt-4"
            style={{ color: "#c7d6c7", fontSize: "16px", lineHeight: 1.5, maxWidth: "440px" }}
          >
            &quot;Earth Exhale&quot; symbolizes the purity and vitality of the Earth&apos;s
            natural environment and its essential role in sustaining life.
          </p>

          {/* CTA row */}
          <div className="flex items-center gap-4 mt-7">
            <button
              className="px-7 py-3 rounded-md font-medium transition-opacity hover:opacity-80"
              style={{
                border: "1px solid #FFFFFF",
                color: "#FFFFFF",
                background: "transparent",
              }}
            >
              Buy Now
            </button>

            <button className="flex items-center gap-2 group">
              <span
                className="flex items-center justify-center rounded-full"
                style={{ width: "36px", height: "36px", border: "1px solid #FFFFFF" }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span style={{ color: "#c7d6c7", fontSize: "15px" }}>Live Demo...</span>
            </button>
          </div>

          {/* Testimonial card — simple translucent dark panel, no backdrop-filter dependency */}
          <div
            className="mt-10 rounded-2xl w-full"
            style={{
              maxWidth: "409px",
              minHeight: "237px",
              padding: "20px",
              background: "rgba(15, 25, 15, 0.45)",
              border: "1px solid rgba(255,255,255,0.25)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <div className="flex items-center" style={{ gap: "16px" }}>
              {/* Fixed-size wrapper guarantees the circle can't be squeezed by flex or by the image's own intrinsic size */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  flex: "0 0 80px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                }}
              >
                <img
                  src="/avatar-ronnie.png"
                  alt="Ronnie Hamill"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div>
                <p style={{ color: "#FFFFFF", fontSize: "18px", fontWeight: 600, margin: 0 }}>
                  Ronnie Hamill
                </p>
                <div style={{ color: "#FFD60A", fontSize: "16px", letterSpacing: "2px" }}>
                  ★★★★☆
                </div>
              </div>
            </div>
            <p className="mt-3" style={{ color: "#c4d4c4", fontSize: "14px", lineHeight: 1.5 }}>
              I can&apos;t express how thrilled I am with my new natural plants! They bring such
              a fresh and vibrant energy to my home.
            </p>
          </div>
        </div>

        {/* Plant card, top right — same simple translucent treatment */}
        <div
          className="absolute top-0 right-0 rounded-2xl p-4"
          style={{
            background: "rgba(15, 25, 15, 0.45)",
            border: "1px solid rgba(255,255,255,0.22)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            width: "clamp(220px, 26vw, 300px)",
          }}
        >
          <img
            src="/plant-aglaonema.png"
            alt="Aglaonema plant"
            className="w-full object-contain"
            style={{
              aspectRatio: "1 / 1",
            }}
          />
          <p style={{ color: "#9fb39f", fontSize: "12px" }} className="mt-2">Indoor Plant</p>
          <p style={{ color: "#FFFFFF", fontSize: "18px", fontWeight: 600 }}>Aglaonema plant</p>
          <button
            className="mt-3 px-5 py-2 rounded-md text-sm transition-opacity hover:opacity-80"
            style={{ border: "1px solid #FFFFFF", color: "#FFFFFF", background: "transparent" }}
          >
            Buy Now
          </button>
          <div className="flex items-center gap-1 mt-3">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="rounded-full transition-all"
                style={{
                  width: i === slide ? "16px" : "6px",
                  height: "6px",
                  background: i === slide ? "#FFFFFF" : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}