# FloraVision 🌿

A pixel-perfect recreation of the FloraVision plant shop landing page, built with **Next.js 14** and **Tailwind CSS**.

## Live Demo

> Deploy URL goes here after Vercel deployment

---

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **JavaScript (ES6+)**
- **Vercel** for deployment

---

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/floravision.git
cd floravision

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build for Production

```bash
npm run build
npm start
```

---

## Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Click **Deploy** — Vercel auto-detects Next.js

---

## Project Structure

```
floravision/
├── app/
│   ├── globals.css       # Global styles + Tailwind directives
│   ├── layout.js         # Root layout with metadata
│   └── page.js           # Main page (assembles all sections)
├── components/
│   ├── Navbar.js         # Responsive navbar with mobile drawer
│   ├── HeroBanner.js     # Hero section with CTA + plant card
│   ├── TrendingPlants.js # Trending plant feature cards
│   ├── TopSellingPlants.js # 6-plant product grid
│   ├── PlantCard.js      # Reusable plant card component
│   ├── CustomerReviews.js # 3-column testimonial section
│   ├── TestimonialCard.js # Reusable review card
│   ├── O2Plants.js       # Slider section with prev/next
│   ├── SectionTitle.js   # Reusable bordered section heading
│   └── Footer.js         # Footer with newsletter form
├── public/               # Static assets
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## Features

- ✅ Pixel-perfect recreation of Figma design
- ✅ Fully responsive (320px – 1440px)
- ✅ Dark theme with deep forest green palette
- ✅ Mobile hamburger navigation drawer
- ✅ Hover transitions on all interactive elements
- ✅ O2 Plants carousel with prev/next controls + dot indicators
- ✅ Plants Type dropdown in navbar
- ✅ Add-to-cart toggle on plant cards
- ✅ Newsletter subscribe form in footer
- ✅ Semantic HTML + aria labels for accessibility
- ✅ Keyboard-navigable elements

---

## Sections Implemented

| Section | Component | Status |
|---|---|---|
| Navbar | `Navbar.js` | ✅ |
| Hero Banner | `HeroBanner.js` | ✅ |
| Trending Plants | `TrendingPlants.js` | ✅ |
| Top Selling Plants | `TopSellingPlants.js` | ✅ |
| Customer Reviews | `CustomerReviews.js` | ✅ |
| Our Best O2 | `O2Plants.js` | ✅ |
| Footer | `Footer.js` | ✅ |

---

*Submitted for SoftDef Frontend Developer Internship Assessment*
