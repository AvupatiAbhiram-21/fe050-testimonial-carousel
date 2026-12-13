# FE-050: Testimonial Carousel Prototype

A standalone, accessible, and reusable **Testimonial Carousel** built with **React, TypeScript, Tailwind CSS, Vite, and Vitest** for **Creare Mind Technical Assessment FE-050**.

## Key Features
- **Manual Navigation:** Previous/Next controls, clickable pagination dots, mobile swipe gestures, and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Reduced Motion:** Honors OS `prefers-reduced-motion: reduce` automatically and exposes an optional `reducedMotion` prop for instant testing.
- **Resilient UI States:** Built-in `loading`, `empty`, and `error` (with Retry) states plus automatic sanitization of malformed or out-of-bounds inputs with zero console errors.
- **Multi-Dataset Reuse:** Demonstrated with two independent fictional datasets (**NovaCloud Workspace** and **Verdant Roasters**) rendered individually or side-by-side.

## Quick Start
```bash
npm install
npm run dev
```

## Run Tests
```bash
npm test
```

## Production Build
```bash
npm run build
```

## Reusable Component API
```tsx
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { NOVACLOUD_TESTIMONIALS } from './data/testimonials';

<TestimonialCarousel
  items={NOVACLOUD_TESTIMONIALS}
  title="Customer Testimonials"
  loop={true}
  isLoading={false}
  error={null}
  onRetry={() => refetch()}
  theme="indigo"
/>;
```
