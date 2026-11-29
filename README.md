# Modern 3D Developer Portfolio · Sahil

A high-performance, dark futuristic 3D developer portfolio web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js** (`@react-three/fiber`, `@react-three/drei`).

---

## 🚀 Key Features

### 1. Visual Aesthetic & Design System
- **Theme:** Dark space engineering palette (`#06080F` deep space background, `#0D111A` frosted glass cards with `backdrop-blur-md` and `1px solid rgba(56, 189, 248, 0.15)` borders).
- **Accents:** Electric cyan (`#22D3EE`) to violet (`#818CF8`) gradients for CTAs, glowing particle nodes, and interactive states.
- **Typography:** Modern geometric sans-serif paired with `JetBrains Mono` for section indicators (`01 / ABOUT ME`), terminal prompts, and status badges.

### 2. Core 3D Experience (React Three Fiber)
- **Hero Interactive 3D Canvas:** Full-bleed 3D scene featuring a rotating, low-poly icosahedron wireframe enclosing an inner glowing crystal core, surrounded by floating cyan/violet data nodes and depth-of-field atmospheric fog.
- **Mouse Parallax & Scroll Reactivity:** Smooth lerped rotation tracking cursor movement, and smooth morphing/scaling linked to scroll depth.
- **3D Tilt Cards:** Interactive perspective tilt (`rotateX`/`rotateY`) with dynamic radial spotlight glow following cursor position on hover.
- **Motion Toggle:** Top navigation control allowing users to toggle 3D canvas dynamics anytime.

### 3. Comprehensive Page Structure
1. **Hero Section:** Pill badge for Newton School of Technology, typewriter cycling subtitle (`> Python Developer`, `> AI/ML Explorer`, etc.), bio summary, CTA actions, and floating glass interest tags.
2. **01 / About Me:** Two-column layout with 3D-framed profile avatar (`SB` monogram placeholder + upload/URL support), academic metadata, narrative bio, and 3 highlight cards (*Areas of Interest*, *Academic Track*, *Current Focus*).
3. **02 / Skills & Stack:** Interactive filter tabs (*All Skills*, *Practicing & Using*, *Currently Learning*), categorized 3D tilt cards (*Programming*, *Core Concepts*, *Developer Tools*) with progress and status pills.
4. **03 / Selected Builds:** Filterable grid with interactive 3D tilt cards, tech stack tags, repository links, and interactive architectural preview modal.
5. **04 / Education:** Academic timeline card for **Newton School of Technology, Pune** (`B.Tech CSE (AI & ML)`, `2026 – 2030`) with coursework tags and expandable Class XII details.
6. **05 / My Journey:** Vertical 5-step interactive progression line with glowing milestone nodes and key takeaways.
7. **06 / Currently Learning:** Bento-style grid covering active study domains (*Python*, *Git & GitHub*, *Linux*, *Web Dev*, *AI/ML*).
8. **07 / Contact:** Direct channel cards (Email, GitHub, LinkedIn, Instagram) + interactive validated contact form with celebratory confetti and `mailto:` link generator.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom Glassmorphism Utilities
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations:** Framer Motion
- **Icons:** `lucide-react`
- **FX:** `canvas-confetti`

---

## 📦 Getting Started

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```
