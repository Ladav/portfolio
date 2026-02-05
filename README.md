# Davinder Singh Portfolio

A premium, high-performance portfolio website featuring advanced 3D animations, dark minimalist aesthetic, and seamless interactive elements.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite) ![Three.js](https://img.shields.io/badge/Three.js-0.172-black?logo=three.js)

## ✨ Features

- **3D Particle Wave Background** - Stunning Three.js particle system with 25,000 particles
- **Smooth Animations** - Framer Motion powered entrance, hover, and scroll animations
- **Glassmorphism Design** - Modern glass-effect UI components with blur effects
- **Interactive Project Gallery** - Year-by-year project showcase with detailed modals
- **Professional Resume Section** - Timeline, skills rating, and interactive tags
- **Responsive Design** - Mobile-first approach with floating action button
- **Scroll Progress Bar** - Visual indicator with gradient glow effect

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Vite + React 19 |
| 3D Graphics | Three.js + React Three Fiber |
| Animations | Framer Motion |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Poppins, Inter (Google Fonts) |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ParticleWave.jsx    # 3D background
│   ├── ScrollProgress.jsx  # Progress bar
│   ├── Navigation.jsx      # Header navigation
│   ├── NDAModal.jsx        # NDA warning modal
│   ├── ProjectModal.jsx    # Project details modal
│   └── FloatingButton.jsx  # Mobile CTA button
├── sections/
│   ├── Hero.jsx            # Hero section
│   ├── Works.jsx           # Project gallery
│   ├── Resume.jsx          # Experience & skills
│   └── Contact.jsx         # Contact section
├── data/
│   ├── projects.js         # Project data
│   └── skills.js           # Skills & experience
├── App.jsx                 # Root component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🎨 Design System

| Element | Value |
|---------|-------|
| Background | `#000000` (Deep Black) |
| Accent | `#eb4a4c` (Vibrant Red) |
| Text | `#ffffff` (Pure White) |
| Muted Text | `rgba(255,255,255,0.6)` |
| Glass Effect | `rgba(255,255,255,0.08)` + blur |

## 📦 Deployment

### Cloudflare Pages

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy to Cloudflare:
   - Connect GitHub repository to Cloudflare Pages
   - Set build command: `npm run build`
   - Set output directory: `dist`

### Manual Deploy

```bash
npm run build
npx wrangler pages deploy dist
```

## 👤 Author

**Davinder Singh** - Senior Software Engineer

- 📧 Email: davinderladav@gmail.com
- 💼 LinkedIn: [davinder-saini](https://linkedin.com/in/davinder-saini)
- 📱 Phone: +91 7973806469

## 📄 License

This project is private and proprietary. All rights reserved.

---

Built with ❤️ using React, Three.js, and Framer Motion
