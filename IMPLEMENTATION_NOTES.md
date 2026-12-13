# Implementation Notes — Assessment FE-050: Testimonial Carousel

**Candidate:** Avupati Abhiram  
**Assessment:** Creare Mind Web Solutions — FE-050 (TSK-22490-50-44)  
**Tech Stack:** React 18, TypeScript, Tailwind CSS, Vite, Vitest, React Testing Library, Lucide Icons

---

## 1. Approach & Architecture
The **Testimonial Carousel** is engineered as a standalone, zero-external-state reusable React + TypeScript module (`src/components/TestimonialCarousel.tsx`) paired with strictly typed interfaces (`src/types/testimonial.ts`) and a dedicated reduced-motion hook (`src/hooks/useReducedMotion.ts`).

The interactive prototype (`src/App.tsx`) acts as a simulated client environment where evaluators can switch between two independent fictional datasets (**NovaCloud Workspace** and **Verdant Roasters**), inspect a side-by-side reuse view, toggle **Reduced Motion**, and test **Loading**, **Empty**, **Error**, and **Invalid Input** states in one click.

## 2. Mandatory Requirements & Key Features
- **Manual Navigation (No Forced Autoplay):** Previous/Next buttons with optional wrap-around looping (`loop` prop), direct pagination dots (`role="tab"`), mobile touch swipe gestures, and full keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Reduced Motion Support:** Automatically observes `window.matchMedia('(prefers-reduced-motion: reduce)')` via `useReducedMotion()`, supports an explicit `reducedMotion` prop override for deterministic testing, disables slide/button transitions and skeleton pulse animations when active, and includes `@media (prefers-reduced-motion: reduce)` CSS rules.
- **Typed Props & Defensive Input Handling:** Strictly typed `Testimonial` and `TestimonialCarouselProps` interfaces. `sanitizeTestimonials()` filters out `null`, `undefined`, or blank entries, clamps ratings to `1–5`, clamps out-of-bounds `initialIndex`, and produces zero console errors.
- **Complete UI States:** Accessible Loading skeleton (`aria-busy="true"`), Empty state (`role="status"`), Error alert (`role="alert"`) with Retry callback, and Normal populated slide view (`aria-live="polite"`).
- **Accessibility & Responsive Layout:** WAI-ARIA carousel landmarks (`role="region"`, `aria-roledescription="carousel"`), focus-visible rings, and responsive Tailwind styling tested across mobile and desktop viewports.

## 3. Verification & Testing
- Unit and integration tests in `src/components/TestimonialCarousel.test.tsx` (Vitest + React Testing Library) verify:
  1. Manual button, pagination dot, and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
  2. Wrap-around looping and non-looping boundary disabling.
  3. Reduced motion detection and prop override.
  4. Loading, empty, and error states (including `onRetry` callback).
  5. Malformed input sanitization with zero console errors.
  6. Simultaneous multi-dataset reuse with independent state.
