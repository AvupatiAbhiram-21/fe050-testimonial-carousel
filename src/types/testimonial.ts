export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating?: number;
  date?: string;
  avatarInitials?: string;
}

export type CarouselTheme = 'indigo' | 'emerald';

export interface TestimonialCarouselProps {
  items?: ReadonlyArray<Testimonial | unknown> | null;
  title?: string;
  subtitle?: string;
  initialIndex?: number;
  loop?: boolean;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  reducedMotion?: boolean;
  theme?: CarouselTheme;
  ariaLabel?: string;
  emptyMessage?: string;
  onSlideChange?: (index: number, item: Testimonial) => void;
  className?: string;
}
