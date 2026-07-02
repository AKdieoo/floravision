"use client";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      id="contact"
      className="px-6 md:px-12 pt-16 pb-10"
      style={{ background: "#0a160a" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo-plant.png" alt="FloraVision logo" className="w-14 h-14" />
              <span className="font-bold text-3xl tracking-tight" style={{ color: "#d6dcd6" }}>
                FloraVision<span style={{ color: "#d6dcd6" }}>.</span>
              </span>
            </div>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#e8ede8", maxWidth: "320px" }}
            >
              &quot;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to
              thrive and elevate your living environment.&quot;
            </p>
            <div className="flex items-center gap-7">
              {["FB", "TW", "LI"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-base font-bold tracking-wide transition-colors duration-200"
                  style={{ color: "#f0f4f0" }}
                  onMouseEnter={(e) => (e.target.style.color = "#c8e63c")}
                  onMouseLeave={(e) => (e.target.style.color = "#f0f4f0")}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg" style={{ color: "#f0f4f0" }}>
              Quick Link&apos;s
            </h4>
            <ul className="space-y-4">
              {["Home", "Type's Of plant's", "Contact", "Privacy"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base underline transition-colors duration-200"
                    style={{ color: "#e8ede8" }}
                    onMouseEnter={(e) => (e.target.style.color = "#c8e63c")}
                    onMouseLeave={(e) => (e.target.style.color = "#e8ede8")}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-6 text-lg" style={{ color: "#f0f4f0" }}>
              For Every Update.
            </h4>
            <div
              className="flex overflow-hidden rounded-lg"
              style={{ border: "1.5px solid #ffffff" }}
            >
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3.5 text-sm outline-none"
                style={{ background: "transparent", color: "#cfd6cf" }}
              />
              <button
                className="px-5 py-3.5 text-xs font-bold tracking-wide transition-colors duration-200"
                style={{ background: "#ffffff", color: "#0f1f0f" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#e8e8e8")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#ffffff")}
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <p className="text-sm" style={{ color: "#9fb09f" }}>
            FloraVision © all right reserve
          </p>
        </div>
      </div>
    </footer>
  );
}