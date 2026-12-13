import React, { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Keyboard,
  Layers,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import {
  MIXED_INVALID_TESTIMONIALS,
  NOVACLOUD_TESTIMONIALS,
  VERDANT_TESTIMONIALS,
} from './data/testimonials';

type DatasetMode = 'novacloud' | 'verdant' | 'both' | 'invalid';
type UiStateMode = 'normal' | 'loading' | 'empty' | 'error';
type MotionMode = 'auto' | 'reduced' | 'full';

export function App() {
  const [datasetMode, setDatasetMode] = useState<DatasetMode>('novacloud');
  const [uiState, setUiState] = useState<UiStateMode>('normal');
  const [motionMode, setMotionMode] = useState<MotionMode>('auto');
  const [loop, setLoop] = useState<boolean>(true);
  const [retryCount, setRetryCount] = useState<number>(0);

  const reducedMotionProp =
    motionMode === 'auto' ? undefined : motionMode === 'reduced';

  const handleRetry = () => {
    setRetryCount((c) => c + 1);
    setUiState('normal');
  };

  const activeItems =
    uiState === 'empty'
      ? []
      : datasetMode === 'novacloud'
        ? NOVACLOUD_TESTIMONIALS
        : datasetMode === 'verdant'
          ? VERDANT_TESTIMONIALS
          : datasetMode === 'invalid'
            ? MIXED_INVALID_TESTIMONIALS
            : NOVACLOUD_TESTIMONIALS;

  const activeTheme = datasetMode === 'verdant' ? 'emerald' : 'indigo';
  const activeTitle =
    datasetMode === 'novacloud'
      ? 'NovaCloud Workspace Reviews'
      : datasetMode === 'verdant'
        ? 'Verdant Roasters Subscriber Stories'
        : 'Sanitized Input Demo (Malformed Records Filtered)';

  const activeSubtitle =
    datasetMode === 'novacloud'
      ? 'Fictional B2B SaaS dataset — 5 verified customer testimonials'
      : datasetMode === 'verdant'
        ? 'Second fictional dataset — proving standalone component reuse'
        : 'Passed 6 raw entries (2 null/undefined, 2 blank, 2 valid with out-of-range ratings)';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      {/* Top Banner */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              ASSESSMENT FE-050 · FRONTEND DEVELOPMENT
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Testimonial Carousel Prototype
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Standalone reusable React + TypeScript module with manual navigation,
              reduced motion, accessibility, and resilient edge-case handling.
            </p>
          </div>
          <div className="flex flex-col items-start text-xs text-slate-500 sm:items-end">
            <span className="font-medium text-slate-700">Avupati Abhiram</span>
            <span>React · TypeScript · Tailwind · Vitest</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
        {/* Interactive Evaluator Control Panel */}
        <section
          aria-label="Interactive prototype controls"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Sliders className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            Interactive State &amp; Acceptance Tester
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Dataset Selector */}
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                Dataset / Reuse Mode
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['novacloud', 'NovaCloud (5)'],
                    ['verdant', 'Verdant (4)'],
                    ['both', 'Side-by-Side Reuse'],
                    ['invalid', 'Invalid Input Test'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setDatasetMode(key);
                      if (uiState === 'empty') setUiState('normal');
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      datasetMode === key
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* UI State Selector */}
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                UI State Simulation
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['normal', 'Normal'],
                    ['loading', 'Loading'],
                    ['empty', 'Empty'],
                    ['error', 'Error'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setUiState(key)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      uiState === key
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Motion & Loop Controls */}
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                Motion &amp; Navigation
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['auto', 'Motion: OS Auto'],
                    ['reduced', 'Reduced Motion ON'],
                    ['full', 'Full Motion'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMotionMode(key)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      motionMode === key
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setLoop((prev) => !prev)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                    loop
                      ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  Loop: {loop ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>

          {retryCount > 0 && (
            <p className="mt-3 text-xs text-emerald-700">
              Retry handler triggered ({retryCount}x) — recovered cleanly to Normal state.
            </p>
          )}
        </section>

        {/* Live Carousel Showcase */}
        {datasetMode === 'both' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <TestimonialCarousel
              items={uiState === 'empty' ? [] : NOVACLOUD_TESTIMONIALS}
              title="NovaCloud Workspace"
              subtitle="Instance A · Indigo Theme (5 items)"
              theme="indigo"
              loop={loop}
              isLoading={uiState === 'loading'}
              error={
                uiState === 'error'
                  ? 'Simulated network timeout while fetching NovaCloud testimonials.'
                  : null
              }
              onRetry={handleRetry}
              reducedMotion={reducedMotionProp}
              ariaLabel="NovaCloud Workspace customer testimonials"
            />
            <TestimonialCarousel
              items={uiState === 'empty' ? [] : VERDANT_TESTIMONIALS}
              title="Verdant Roasters"
              subtitle="Instance B · Emerald Theme (4 items)"
              theme="emerald"
              loop={loop}
              isLoading={uiState === 'loading'}
              error={
                uiState === 'error'
                  ? 'Simulated API failure while fetching Verdant Roasters reviews.'
                  : null
              }
              onRetry={handleRetry}
              reducedMotion={reducedMotionProp}
              ariaLabel="Verdant Roasters subscriber testimonials"
            />
          </div>
        ) : (
          <TestimonialCarousel
            items={activeItems}
            title={activeTitle}
            subtitle={activeSubtitle}
            theme={activeTheme}
            loop={loop}
            isLoading={uiState === 'loading'}
            error={
              uiState === 'error'
                ? 'Simulated service error: unable to fetch testimonial feed.'
                : null
            }
            onRetry={handleRetry}
            reducedMotion={reducedMotionProp}
            ariaLabel={`${activeTitle} carousel`}
          />
        )}

        {/* Feature & Keyboard Guide + Integration Example */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <Keyboard className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              Keyboard &amp; Accessibility Verification
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Click or focus the carousel, then press{' '}
                  <kbd className="rounded border bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    &larr;
                  </kbd>{' '}
                  /{' '}
                  <kbd className="rounded border bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    &rarr;
                  </kbd>{' '}
                  for Previous / Next, or{' '}
                  <kbd className="rounded border bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    Home
                  </kbd>{' '}
                  /{' '}
                  <kbd className="rounded border bg-slate-100 px-1.5 py-0.5 text-xs font-semibold">
                    End
                  </kbd>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Automatic <code className="text-xs">prefers-reduced-motion: reduce</code>{' '}
                  detection plus explicit <code className="text-xs">reducedMotion</code> prop.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  WAI-ARIA landmarks (<code className="text-xs">role=&quot;region&quot;</code>,{' '}
                  <code className="text-xs">aria-roledescription=&quot;carousel&quot;</code>,{' '}
                  <code className="text-xs">aria-live=&quot;polite&quot;</code>).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Supports mobile touch swipe gestures and responsive layouts down to 320px.
                </span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-100 shadow-sm">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Code2 className="h-5 w-5 text-indigo-400" aria-hidden="true" />
              Reusable Integration Example
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950/70 p-4 text-xs leading-relaxed text-indigo-200">
{`import { TestimonialCarousel } from './components/TestimonialCarousel';
import { VERDANT_TESTIMONIALS } from './data/testimonials';

<TestimonialCarousel
  items={VERDANT_TESTIMONIALS}
  title="Customer Stories"
  theme="emerald"
  loop={true}
  isLoading={false}
  error={null}
  onRetry={() => refetch()}
  onSlideChange={(index, item) => console.info(index, item.id)}
/>`}
            </pre>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <Layers className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Drop-in standalone module with zero external state dependencies.
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
