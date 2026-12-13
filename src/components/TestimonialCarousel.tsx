import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  MessageSquareOff,
  Quote,
  RefreshCw,
  Star,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  CarouselTheme,
  Testimonial,
  TestimonialCarouselProps,
} from '../types/testimonial';

const THEME_STYLES: Record<
  CarouselTheme,
  {
    badge: string;
    quoteIcon: string;
    avatar: string;
    dotActive: string;
    dotHover: string;
    buttonFocus: string;
    star: string;
    borderAccent: string;
  }
> = {
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    quoteIcon: 'text-indigo-500/25',
    avatar: 'bg-indigo-600 text-white',
    dotActive: 'bg-indigo-600 w-7',
    dotHover: 'hover:bg-indigo-300',
    buttonFocus: 'focus-visible:ring-indigo-500',
    star: 'text-amber-400 fill-amber-400',
    borderAccent: 'border-indigo-100',
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    quoteIcon: 'text-emerald-600/25',
    avatar: 'bg-emerald-600 text-white',
    dotActive: 'bg-emerald-600 w-7',
    dotHover: 'hover:bg-emerald-300',
    buttonFocus: 'focus-visible:ring-emerald-500',
    star: 'text-amber-400 fill-amber-400',
    borderAccent: 'border-emerald-100',
  },
};

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Validates and sanitizes raw input items so malformed records never break rendering
 * or produce console errors.
 */
export function sanitizeTestimonials(
  rawItems: ReadonlyArray<Testimonial | unknown> | null | undefined
): Testimonial[] {
  if (!Array.isArray(rawItems)) return [];

  const valid: Testimonial[] = [];
  rawItems.forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') return;
    const candidate = entry as Record<string, unknown>;
    const quote = typeof candidate.quote === 'string' ? candidate.quote.trim() : '';
    const author = typeof candidate.author === 'string' ? candidate.author.trim() : '';

    if (!quote || !author) return;

    const id =
      typeof candidate.id === 'string' && candidate.id.trim().length > 0
        ? candidate.id.trim()
        : `testimonial-${idx}`;

    const role = typeof candidate.role === 'string' ? candidate.role.trim() : 'Customer';
    const company = typeof candidate.company === 'string' ? candidate.company.trim() : '';
    const date = typeof candidate.date === 'string' ? candidate.date.trim() : undefined;

    let rating: number | undefined;
    if (typeof candidate.rating === 'number' && Number.isFinite(candidate.rating)) {
      rating = Math.min(5, Math.max(1, Math.round(candidate.rating)));
    }

    const avatarInitials =
      typeof candidate.avatarInitials === 'string' && candidate.avatarInitials.trim().length > 0
        ? candidate.avatarInitials.trim().slice(0, 2).toUpperCase()
        : computeInitials(author);

    valid.push({
      id,
      quote,
      author,
      role,
      company,
      rating,
      date,
      avatarInitials,
    });
  });

  return valid;
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  items,
  title,
  subtitle,
  initialIndex = 0,
  loop = true,
  isLoading = false,
  error = null,
  onRetry,
  reducedMotion,
  theme = 'indigo',
  ariaLabel = 'Customer testimonials',
  emptyMessage = 'No testimonials are available to display right now.',
  onSlideChange,
  className = '',
}) => {
  const validItems = useMemo(() => sanitizeTestimonials(items), [items]);
  const isReducedMotion = useReducedMotion(reducedMotion);
  const styles = THEME_STYLES[theme] ?? THEME_STYLES.indigo;

  const clampIndex = useCallback(
    (idx: number, length: number) => {
      if (length <= 0) return 0;
      const safeIdx = Number.isFinite(idx) ? Math.floor(idx) : 0;
      return Math.min(length - 1, Math.max(0, safeIdx));
    },
    []
  );

  const [currentIndex, setCurrentIndex] = useState<number>(() =>
    clampIndex(initialIndex, validItems.length)
  );
  const [direction, setDirection] = useState<'next' | 'prev' | 'none'>('none');
  const touchStartX = useRef<number | null>(null);

  // Keep active index within bounds whenever the dataset changes
  useEffect(() => {
    setCurrentIndex((prev) => clampIndex(prev, validItems.length));
  }, [validItems.length, clampIndex]);

  // Reset to initialIndex when the dataset identity changes
  useEffect(() => {
    setCurrentIndex(clampIndex(initialIndex, validItems.length));
    setDirection('none');
  }, [items, initialIndex, validItems.length, clampIndex]);

  const total = validItems.length;
  const canGoPrev = total > 1 && (loop || currentIndex > 0);
  const canGoNext = total > 1 && (loop || currentIndex < total - 1);

  const goToIndex = useCallback(
    (targetIndex: number, dir: 'next' | 'prev' | 'none' = 'none') => {
      if (total === 0) return;
      let nextIdx = targetIndex;
      if (loop) {
        nextIdx = ((targetIndex % total) + total) % total;
      } else {
        nextIdx = clampIndex(targetIndex, total);
      }
      if (nextIdx === currentIndex) return;
      setDirection(dir);
      setCurrentIndex(nextIdx);
      if (onSlideChange && validItems[nextIdx]) {
        onSlideChange(nextIdx, validItems[nextIdx]);
      }
    },
    [total, loop, clampIndex, currentIndex, onSlideChange, validItems]
  );

  const handlePrev = useCallback(() => {
    if (!canGoPrev) return;
    goToIndex(currentIndex - 1, 'prev');
  }, [canGoPrev, currentIndex, goToIndex]);

  const handleNext = useCallback(() => {
    if (!canGoNext) return;
    goToIndex(currentIndex + 1, 'next');
  }, [canGoNext, currentIndex, goToIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (isLoading || Boolean(error) || total <= 1) return;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        handlePrev();
        break;
      case 'ArrowRight':
        event.preventDefault();
        handleNext();
        break;
      case 'Home':
        event.preventDefault();
        goToIndex(0, 'prev');
        break;
      case 'End':
        event.preventDefault();
        goToIndex(total - 1, 'next');
        break;
      default:
        break;
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 1) {
      touchStartX.current = event.touches[0].clientX;
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || event.changedTouches.length === 0) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const activeItem = validItems[currentIndex];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-reduced-motion={isReducedMotion ? 'true' : 'false'}
      className={`rounded-2xl border ${styles.borderAccent} bg-white p-6 shadow-sm outline-none focus-visible:ring-2 ${styles.buttonFocus} sm:p-8 ${className}`}
    >
      {/* Header Row */}
      {(title || subtitle) && (
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
            )}
          </div>
          {!isLoading && !error && total > 0 && (
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles.badge}`}
              aria-label={`Slide ${currentIndex + 1} of ${total}`}
            >
              {currentIndex + 1} / {total}
            </span>
          )}
        </div>
      )}

      {/* State 1: Loading */}
      {isLoading ? (
        <div
          role="status"
          aria-busy="true"
          aria-live="polite"
          aria-label="Loading testimonials"
          className="space-y-5 py-4"
        >
          <span className="sr-only">Loading testimonials...</span>
          <div
            className={`h-4 w-28 rounded bg-slate-200 ${
              isReducedMotion ? '' : 'animate-pulse'
            }`}
          />
          <div className="space-y-2.5">
            <div
              className={`h-5 w-full rounded bg-slate-200 ${
                isReducedMotion ? '' : 'animate-pulse'
              }`}
            />
            <div
              className={`h-5 w-11/12 rounded bg-slate-200 ${
                isReducedMotion ? '' : 'animate-pulse'
              }`}
            />
            <div
              className={`h-5 w-3/4 rounded bg-slate-200 ${
                isReducedMotion ? '' : 'animate-pulse'
              }`}
            />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <div
              className={`h-11 w-11 rounded-full bg-slate-200 ${
                isReducedMotion ? '' : 'animate-pulse'
              }`}
            />
            <div className="space-y-2">
              <div
                className={`h-4 w-36 rounded bg-slate-200 ${
                  isReducedMotion ? '' : 'animate-pulse'
                }`}
              />
              <div
                className={`h-3 w-48 rounded bg-slate-200 ${
                  isReducedMotion ? '' : 'animate-pulse'
                }`}
              />
            </div>
          </div>
        </div>
      ) : error ? (
        /* State 2: Error */
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/70 px-6 py-10 text-center"
        >
          <AlertCircle className="h-9 w-9 text-rose-600" aria-hidden="true" />
          <h3 className="mt-3 text-base font-semibold text-rose-900">
            Unable to load testimonials
          </h3>
          <p className="mt-1 max-w-md text-sm text-rose-700">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 ${
                isReducedMotion ? 'transition-none' : 'transition-colors duration-200'
              }`}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </button>
          )}
        </div>
      ) : total === 0 || !activeItem ? (
        /* State 3: Empty */
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"
        >
          <MessageSquareOff
            className="h-9 w-9 text-slate-400"
            aria-hidden="true"
          />
          <h3 className="mt-3 text-base font-semibold text-slate-800">
            No testimonials yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-600">{emptyMessage}</p>
        </div>
      ) : (
        /* State 4: Normal Populated Slide */
        <div>
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden rounded-xl bg-slate-50/80 p-6 sm:p-8"
          >
            <Quote
              className={`pointer-events-none absolute right-5 top-5 h-12 w-12 ${styles.quoteIcon}`}
              aria-hidden="true"
            />

            <div
              key={activeItem.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`Testimonial ${currentIndex + 1} of ${total}`}
              aria-live="polite"
              aria-atomic="true"
              data-slide-direction={direction}
              className={
                isReducedMotion
                  ? 'transition-none'
                  : 'transition-all duration-300 ease-out'
              }
            >
              {/* Star Rating */}
              {typeof activeItem.rating === 'number' && (
                <div
                  className="mb-4 flex items-center gap-1"
                  aria-label={`Rated ${activeItem.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-4 w-4 ${
                        starIdx < activeItem.rating!
                          ? styles.star
                          : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                  {activeItem.date && (
                    <span className="ml-2 text-xs text-slate-500">
                      {activeItem.date}
                    </span>
                  )}
                </div>
              )}

              {/* Quote Body */}
              <blockquote className="relative z-10 text-base leading-relaxed text-slate-800 sm:text-lg">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>

              {/* Author Attribution */}
              <div className="mt-6 flex items-center gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${styles.avatar}`}
                  aria-hidden="true"
                >
                  {activeItem.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {activeItem.author}
                  </p>
                  <p className="truncate text-xs text-slate-600">
                    {activeItem.role}
                    {activeItem.company ? ` · ${activeItem.company}` : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Manual Navigation Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canGoPrev}
                aria-label="Previous testimonial"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 ${styles.buttonFocus} focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${
                  isReducedMotion
                    ? 'transition-none'
                    : 'transition-colors duration-200'
                }`}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                aria-label="Next testimonial"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 ${styles.buttonFocus} focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${
                  isReducedMotion
                    ? 'transition-none'
                    : 'transition-colors duration-200'
                }`}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Pagination Dot Indicators */}
            {total > 1 && (
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Choose a testimonial to display"
              >
                {validItems.map((item, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Go to testimonial ${idx + 1} of ${total}`}
                      onClick={() =>
                        goToIndex(idx, idx > currentIndex ? 'next' : 'prev')
                      }
                      className={`h-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 ${styles.buttonFocus} focus-visible:ring-offset-2 ${
                        isReducedMotion
                          ? 'transition-none'
                          : 'transition-all duration-200'
                      } ${
                        isActive
                          ? styles.dotActive
                          : `w-2.5 bg-slate-300 ${styles.dotHover}`
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialCarousel;
