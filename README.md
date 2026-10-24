# 🚀 Sankalp Singh — Portfolio Website

A premium, production-ready portfolio website built for an AI/ML Engineer & Data Analyst.

![Tech Stack](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-purple?style=flat-square&logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-teal?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-pink?style=flat-square)

---

## ✨ Features

- **Modern dark theme** with glassmorphism, gradient text, and animated orbs
- **Custom animated cursor** with smooth ring tracking
- **Particle network** background with canvas animations
- **Typing animation** in hero section
- **Animated skill bars** with IntersectionObserver triggers
- **Project cards** with filter tabs and detailed modal popups
- **Smooth scroll** with scroll-progress indicator
- **Timeline** for experience and education
- **Certifications grid** with hover effects
- **Contact form** with EmailJS integration
- **Dark/Light mode** toggle with localStorage persistence
- **Animated counters** (react-countup)
- **GitHub Stats** live embed
- **Fully responsive** — mobile, tablet, desktop
- **SEO optimized** — meta tags, Open Graph, Twitter Card
- **Performance optimized** — lazy loading, code splitting

---

## 🗂 Project Structure

```
sankalp-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Hero with typing animation
│   │   │   ├── About.tsx         # About + animated stats + GitHub stats
│   │   │   ├── Skills.tsx        # Tabbed skill bars
│   │   │   ├── Timeline.tsx      # Experience + Education timelines
│   │   │   ├── Projects.tsx      # Project cards + filter + modal
│   │   │   ├── Certifications.tsx# Certifications grid
│   │   │   ├── Leadership.tsx    # Activities & leadership
│   │   │   └── Contact.tsx       # Contact form (EmailJS)
│   │   └── ui/
│   │       ├── Cursor.tsx        # Custom cursor
│   │       ├── Particles.tsx     # Canvas particles
│   │       ├── Navbar.tsx        # Sticky nav + mobile menu
│   │       └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts          # All content data (easy to update)
│   ├── hooks/
│   │   └── index.ts              # useScrollProgress, useTheme
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## 🛠 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm 9+ or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/sankalpg007/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open http://localhost:5173
```

---

## 📧 EmailJS Setup (Contact Form)

1. Sign up at [emailjs.com](https://www.emailjs.com/) (free plan available)
2. Create an Email Service (Gmail, Outlook, etc.)
3. Create an Email Template with variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Open `src/components/sections/Contact.tsx` and replace:

```typescript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
```

---

## 🎨 Customization

### Update Your Info
All personal data lives in **`src/data/portfolio.ts`**:
- `personal` — name, email, social links
- `skills` — technical skills with proficiency levels
- `projects` — project details, metrics, tech stack
- `certifications` — list of certs
- `leadership` — activities and roles

### Color Palette
Defined in `tailwind.config.js`:
```js
accent: {
  DEFAULT: '#6C63FF',  // Primary violet
  cyan: '#00D4FF',     // Cyan accent
  violet: '#8B5CF6',   // Soft violet
  pink: '#EC4899',     // Pink accent
  green: '#10B981',    // Success green
}
```

### Fonts (loaded via Google Fonts)
- **Display/Headings**: [Syne](https://fonts.google.com/specimen/Syne) — bold, geometric
- **Body**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) — clean, readable
- **Monospace**: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — developer aesthetic

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect GitHub repo at vercel.com for auto-deploy
```

**Vercel Settings:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework: Vite

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

**Netlify Settings:**
- Build Command: `npm run build`
- Publish Directory: `dist`

### GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## 📊 Resume File

Add your resume PDF as `/public/Sankalp_Singh_Resume.pdf` for the download button to work.

---

## ⚡ Performance Tips

1. **Optimize images** — use WebP format, compress before adding
2. **Lazy load** heavy sections with React.lazy() + Suspense
3. **Preload fonts** — already handled in index.html
4. **Code splitting** — configured in vite.config.ts
5. **Cache headers** — set on Vercel/Netlify for static assets

---

## 🔍 SEO Checklist

- [x] Title + meta description in `index.html`
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Semantic HTML (sections, headings hierarchy)
- [x] Alt text on images
- [x] Fast load (Vite build)
- [ ] Add `sitemap.xml` for production
- [ ] Add `robots.txt`
- [ ] Connect Google Search Console

---

## 📦 npm Scripts

```bash
npm run dev      # Start dev server (localhost:5173)
npm run build    # Production build (output: dist/)
npm run preview  # Preview production build locally
```

---

## 🤝 License

MIT License — feel free to use and adapt.

---

**Built with ❤️ by Sankalp Singh | sankalpwork880@gmail.com**

## Portfolio refresh (October 2026)

This version refreshes the complete site around a dark navy / violet / cyan editorial design inspired by the supplied reference. It includes a responsive hero composition, generated CSS project visuals, updated resume-grounded experience and projects, skills panels, experience/education timeline, credentials, leadership, and contact form.

### Before publishing

1. Replace `public/Sankalp_Singh_Resume.pdf` with the latest resume when ready. The download CTA points to this file.
2. Confirm the EmailJS service/template configuration in `src/components/sections/Contact.tsx` and test a real submission.
3. Project code links intentionally point to the public GitHub profile until individual repository URLs are confirmed; update `github` in `src/data/portfolio.ts` per project when available.
4. Run `npm ci`, `npm run build`, then `npm run dev` and test desktop/mobile navigation, theme toggle, resume download, project dialogs, and contact submission before deploying.
