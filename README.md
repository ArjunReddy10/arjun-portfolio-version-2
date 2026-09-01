# Arjun Reddy Banda — Interactive Portfolio

A recruiter-friendly portfolio with an optional pastel 3D story mode. The default Quick View keeps projects, skills, education, contact details, and résumé access easy to scan; Explore Mode turns the same story into a navigable world.

## Experience

- Quick View for fast project and career review
- Explore Mode built with React Three Fiber, Three.js, Drei, Motion, and a focused GSAP camera sequence
- Four project case studies with preserved live links and source links
- Interactive skill tree and career/research timeline
- Reduced-motion and small-screen fallback without WebGL
- Accessible modal focus management, keyboard escape behavior, and semantic metadata
- Static export for the existing GitHub Pages workflow

## Local development

Node.js 22.13 or newer is required.

```bash
npm install
npm run dev
npm run build
npm test
npm run lint
```

The production site remains configured for `/arjun-portfolio-version-2/`. Redesign work should stay on a feature branch until reviewed and merged.
