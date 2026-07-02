"use client";
import { useState } from "react";

const indieFlower = { fontFamily: "'Indie Flower', cursive", fontSize: "24px", fontWeight: 400, color: "#FFFFFF" };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [plantsOpen, setPlantsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4"
      style={{ background: "rgba(8,21,8,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid #1a2a1a" }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <img src="/logo-plant.png" alt="FloraVision logo" width={40} height={40} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: "28px", color: "#FFFFFF" }}>
            FloraVision<span className="text-white">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-10">
          <li>
            <a href="#" style={indieFlower} className="hover:opacity-75 transition-opacity">Home</a>
          </li>
          <li className="relative">
            <button
              style={indieFlower}
              className="flex items-center gap-1 hover:opacity-75 transition-opacity"
              onClick={() => setPlantsOpen(!plantsOpen)}
              onBlur={() => setTimeout(() => setPlantsOpen(false), 150)}
            >
              Plants Type
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
            {plantsOpen && (
              <div className="absolute top-10 left-0 py-2 rounded-xl min-w-[160px]"
                style={{ background: "#1a2d1a", border: "1px solid #2a3f2a", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
                {["Indoor Plants","Outdoor Plants","O2 Plants","Desk Plants"].map(item => (
                  <a key={item} href="#"
                    className="block px-4 py-2 text-sm transition-all duration-150 hover:bg-[#2a3f2a]"
                    style={{ color: "#c0d4c0" }}>
                    {item}
                  </a>
                ))}
              </div>
            )}
          </li>
          <li>
            <a href="#" style={indieFlower} className="hover:opacity-75 transition-opacity">More</a>
          </li>
          <li>
            <a href="#contact" style={indieFlower} className="hover:opacity-75 transition-opacity">Contact</a>
          </li>
        </ul>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="p-2 transition-opacity hover:opacity-75" style={{color:"#FFFFFF"}} aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="p-2 transition-opacity hover:opacity-75" style={{color:"#FFFFFF"}} aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
          <button className="p-2 transition-opacity hover:opacity-75" style={{color:"#FFFFFF"}} aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" style={{color:"#FFFFFF"}}
          onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 py-3 px-2 rounded-xl"
          style={{ background: "#1a2d1a", border: "1px solid #2a3f2a" }}>
          {["Home","Plants Type","More","Contact"].map(l => (
            <a key={l} href="#"
              className="block px-4 py-3 rounded-lg transition-colors hover:bg-[#2a3f2a]"
              style={indieFlower}
              onClick={() => setMobileOpen(false)}>
              {l}
            </a>
          ))}
          <div className="flex items-center gap-4 px-4 pt-3 mt-1" style={{borderTop:"1px solid #2a3f2a"}}>
            <button className="p-2" style={{color:"#FFFFFF"}} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className="p-2" style={{color:"#FFFFFF"}} aria-label="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}