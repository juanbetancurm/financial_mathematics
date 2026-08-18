import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { clampStepIndex, currentStepIndex, stepProgress } from '../lib/readingSteps';

const STEP_SELECTOR = [
  '.reading > .hero',
  '.reading > .part-head',
  '.reading > .module-grid',
  '.reading > .toc-grid',
  '.reading > .section',
  '.reading > .pager',
].join(', ');

function getSteps() {
  return [...document.querySelectorAll(STEP_SELECTOR)];
}

function getStepLabel(step) {
  if (!step) return '';
  if (step.classList.contains('module-grid')) return 'Índice de temas';
  if (step.classList.contains('toc-grid')) return 'Partes del módulo';
  if (step.classList.contains('pager')) return 'Continuar';
  return step.querySelector('h1, h2')?.textContent?.trim() ?? '';
}

function activeStepIndex(steps) {
  const offsets = steps.map((step) => step.getBoundingClientRect().top + window.scrollY);
  return currentStepIndex(offsets, window.scrollY + window.innerHeight * 0.35);
}

function scrollToStep(steps, index) {
  const target = steps[clampStepIndex(index, steps.length)];
  if (!target) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

export default function ReadingNavigator() {
  const { pathname } = useLocation();
  const [state, setState] = useState({ current: 0, total: 0, label: '' });

  useEffect(() => {
    let frame = 0;

    const refresh = () => {
      frame = 0;
      const steps = getSteps();
      const current = activeStepIndex(steps);
      setState({ current, total: steps.length, label: getStepLabel(steps[current]) });
    };
    const scheduleRefresh = () => {
      if (!frame) frame = window.requestAnimationFrame(refresh);
    };
    const move = (change) => {
      const steps = getSteps();
      scrollToStep(steps, activeStepIndex(steps) + change);
    };
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target.closest('input, textarea, select, button, a, [contenteditable="true"]')) return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        move(1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        move(-1);
      }
    };

    frame = window.requestAnimationFrame(refresh);
    window.addEventListener('scroll', scheduleRefresh, { passive: true });
    window.addEventListener('resize', scheduleRefresh);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleRefresh);
      window.removeEventListener('resize', scheduleRefresh);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pathname]);

  if (state.total < 2) return null;

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span style={{ width: `${stepProgress(state.current, state.total)}%` }} />
      </div>
      <div className="reading-status" aria-live="polite">
        <span>{state.label}</span>
        <b>
          {state.current + 1} / {state.total}
        </b>
      </div>
      <nav className="reading-controls" aria-label="Navegación paso a paso">
        <button
          type="button"
          onClick={() => scrollToStep(getSteps(), state.current - 1)}
          disabled={state.current === 0}
          aria-label="Ir al paso anterior"
          title="Paso anterior (flecha arriba)"
        >
          ↑
        </button>
        <span aria-hidden="true">{state.current + 1}</span>
        <button
          type="button"
          onClick={() => scrollToStep(getSteps(), state.current + 1)}
          disabled={state.current === state.total - 1}
          aria-label="Ir al paso siguiente"
          title="Paso siguiente (flecha abajo)"
        >
          ↓
        </button>
      </nav>
    </>
  );
}
