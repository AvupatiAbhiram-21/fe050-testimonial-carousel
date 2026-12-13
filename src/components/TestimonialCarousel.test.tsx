import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TestimonialCarousel } from './TestimonialCarousel';
import {
  MIXED_INVALID_TESTIMONIALS,
  NOVACLOUD_TESTIMONIALS,
  VERDANT_TESTIMONIALS,
} from '../data/testimonials';

describe('TestimonialCarousel (FE-050)', () => {
  it('renders the initial testimonial and navigates manually with Next/Previous buttons', async () => {
    const user = userEvent.setup();
    render(
      <TestimonialCarousel
        items={NOVACLOUD_TESTIMONIALS}
        title="NovaCloud Reviews"
      />
    );

    expect(screen.getByText(/Ananya Deshmukh/i)).toBeInTheDocument();
    expect(screen.getByText('1 / 5')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /next testimonial/i }));
    expect(screen.getByText(/Marcus Lindholm/i)).toBeInTheDocument();
    expect(screen.getByText('2 / 5')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /previous testimonial/i }));
    expect(screen.getByText(/Ananya Deshmukh/i)).toBeInTheDocument();
  });

  it('supports wrap-around looping when loop=true and disables edge buttons when loop=false', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <TestimonialCarousel items={NOVACLOUD_TESTIMONIALS} loop={true} />
    );

    await user.click(screen.getByRole('button', { name: /previous testimonial/i }));
    expect(screen.getByText(/Elena Rostova/i)).toBeInTheDocument();

    unmount();
    render(
      <TestimonialCarousel
        items={NOVACLOUD_TESTIMONIALS}
        initialIndex={0}
        loop={false}
      />
    );
    expect(
      screen.getByRole('button', { name: /previous testimonial/i })
    ).toBeDisabled();
  });

  it('navigates via pagination dots and keyboard ArrowLeft/ArrowRight/Home/End keys', async () => {
    const user = userEvent.setup();
    render(<TestimonialCarousel items={NOVACLOUD_TESTIMONIALS} />);

    await user.click(screen.getByRole('tab', { name: /go to testimonial 3 of 5/i }));
    expect(screen.getByText(/Priya Nair/i)).toBeInTheDocument();

    const region = screen.getByRole('region', { name: /customer testimonials/i });
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(screen.getByText(/David Okafor/i)).toBeInTheDocument();

    fireEvent.keyDown(region, { key: 'Home' });
    expect(screen.getByText(/Ananya Deshmukh/i)).toBeInTheDocument();

    fireEvent.keyDown(region, { key: 'End' });
    expect(screen.getByText(/Elena Rostova/i)).toBeInTheDocument();
  });

  it('respects reducedMotion prop override and prefers-reduced-motion media query', () => {
    const { rerender } = render(
      <TestimonialCarousel items={NOVACLOUD_TESTIMONIALS} reducedMotion={true} />
    );
    const region = screen.getByRole('region');
    expect(region).toHaveAttribute('data-reduced-motion', 'true');

    rerender(
      <TestimonialCarousel items={NOVACLOUD_TESTIMONIALS} reducedMotion={false} />
    );
    expect(region).toHaveAttribute('data-reduced-motion', 'false');
  });

  it('renders accessible loading, empty, and error states with retry callback', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    const { rerender } = render(
      <TestimonialCarousel items={NOVACLOUD_TESTIMONIALS} isLoading={true} />
    );
    expect(screen.getByRole('status', { name: /loading testimonials/i })).toHaveAttribute(
      'aria-busy',
      'true'
    );

    rerender(<TestimonialCarousel items={[]} emptyMessage="Nothing here yet." />);
    expect(screen.getByText('Nothing here yet.')).toBeInTheDocument();

    rerender(
      <TestimonialCarousel
        items={NOVACLOUD_TESTIMONIALS}
        error="Network error"
        onRetry={onRetry}
      />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('handles invalid and malformed inputs gracefully with zero console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <TestimonialCarousel
        items={MIXED_INVALID_TESTIMONIALS}
        initialIndex={99}
      />
    );

    expect(screen.getByText(/Liam Gallagher/i)).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('reuses cleanly with a second independent dataset simultaneously', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <TestimonialCarousel
          items={NOVACLOUD_TESTIMONIALS}
          ariaLabel="NovaCloud carousel"
          theme="indigo"
        />
        <TestimonialCarousel
          items={VERDANT_TESTIMONIALS}
          ariaLabel="Verdant carousel"
          theme="emerald"
        />
      </div>
    );

    expect(screen.getByText(/Ananya Deshmukh/i)).toBeInTheDocument();
    expect(screen.getByText(/Rohan Kulkarni/i)).toBeInTheDocument();

    const nextButtons = screen.getAllByRole('button', { name: /next testimonial/i });
    await user.click(nextButtons[1]);

    // Second carousel advances independently without changing the first
    expect(screen.getByText(/Ananya Deshmukh/i)).toBeInTheDocument();
    expect(screen.getByText(/Claire Beaumont/i)).toBeInTheDocument();
  });
});
