"use client";
import { useState } from "react";

export default function PlantCard({
  name,
  description,
  price,
  image = "/plant-placeholder.png",
}) {
  const [inCart, setInCart] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex flex-col cursor-pointer transition-all duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "32px",
        border: hovered
          ? "2px solid #2F80ED"
          : "2px solid rgba(255,255,255,0.08)",
        backgroundColor: "#1a2e1a",
        boxShadow: hovered
          ? "0 0 20px rgba(47,128,237,0.2), 0 9px 18px rgba(0,0,0,0.35)"
          : "0 9px 18px rgba(0,0,0,0.25)",
        overflow: "hidden",
      }}
    >
      <div
        className="w-full flex items-center justify-center"
        style={{ height: "260px", backgroundColor: "#1a2e1a" }}
      >
        <img
          src={image}
          alt={name}
          className="transition-transform duration-300"
          style={{
            width: "80%",
            height: "240px",
            objectFit: "contain",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))",
          }}
        />
      </div>

      <div className="flex flex-col p-5 pt-3 flex-1">
        <h3
          className="font-semibold mb-1"
          style={{ fontSize: "18px", lineHeight: 1.3, color: "#FFFFFF" }}
        >
          {name}
        </h3>

        <p
          className="mb-4 flex-1"
          style={{ fontSize: "13px", lineHeight: 1.6, color: "#8aab8a" }}
        >
          {description}
        </p>

        <div className="flex items-center justify-between">
          <span className="font-bold" style={{ fontSize: "17px", color: "#FFFFFF" }}>
            Rs. {price}/-
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setInCart(!inCart);
            }}
            aria-label="Add to cart"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: inCart ? "#c8e63c" : "rgba(255,255,255,0.1)",
              color: inCart ? "#0f1f0f" : "#ffffff",
              transition: "all 0.2s",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}