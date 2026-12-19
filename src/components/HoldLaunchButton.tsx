import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './HoldLaunchButton.css';

const HOLD_DURATION_MS = 850;
const DRAIN_DURATION_MS = 220;

export interface HoldLaunchHandle {
  startHold: () => void;
  cancelHold: () => void;
  focus: () => void;
}

interface HoldLaunchButtonProps {
  label: string;
  hint: string;
  url: string;
  ariaLabel: string;
  disabled?: boolean;
  sameTab?: boolean;
}

export const HoldLaunchButton = forwardRef<HoldLaunchHandle, HoldLaunchButtonProps>(
  function HoldLaunchButton({ label, hint, url, ariaLabel, disabled = false, sameTab = false }, ref) {
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const resetTimerRef = useRef<number | null>(null);
    const progressRef = useRef(0);
    const holdingRef = useRef(false);
    const [isHolding, setIsHolding] = useState(false);
    const [isLaunched, setIsLaunched] = useState(false);

    const setVisualProgress = useCallback((value: number) => {
      progressRef.current = value;
      buttonRef.current?.style.setProperty('--hold-progress', value.toFixed(4));
    }, []);

    const stopRaf = useCallback(() => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }, []);

    const triggerLaunch = useCallback(() => {
      holdingRef.current = false;
      setIsHolding(false);
      setIsLaunched(true);
      setVisualProgress(1);

      if (sameTab) {
        window.location.assign(url);
      } else {
        const win = window.open(url, '_blank');
        if (win) {
          win.opener = null;
        } else {
          window.location.assign(url);
        }
      }

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setIsLaunched(false);
        setVisualProgress(0);
      }, 650);
    }, [sameTab, setVisualProgress, url]);

    const startHold = useCallback(() => {
      if (disabled || holdingRef.current || isLaunched) return;
      stopRaf();
      holdingRef.current = true;
      setIsHolding(true);

      const startProgress = progressRef.current;
      const startTime = performance.now();

      const step = (now: number) => {
        if (!holdingRef.current) return;
        const elapsed = now - startTime;
        const next = Math.min(1, startProgress + elapsed / HOLD_DURATION_MS);
        setVisualProgress(next);

        if (next >= 1) {
          rafRef.current = null;
          triggerLaunch();
          return;
        }
        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    }, [disabled, isLaunched, setVisualProgress, stopRaf, triggerLaunch]);

    const cancelHold = useCallback(() => {
      if (!holdingRef.current) return;
      holdingRef.current = false;
      setIsHolding(false);
      stopRaf();

      const startProgress = progressRef.current;
      if (startProgress <= 0) return;

      const startTime = performance.now();
      const drain = (now: number) => {
        if (holdingRef.current) return;
        const elapsed = now - startTime;
        const next = Math.max(0, startProgress * (1 - elapsed / DRAIN_DURATION_MS));
        setVisualProgress(next);
        if (next > 0) {
          rafRef.current = window.requestAnimationFrame(drain);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(drain);
    }, [setVisualProgress, stopRaf]);

    useImperativeHandle(
      ref,
      () => ({
        startHold,
        cancelHold,
        focus: () => buttonRef.current?.focus({ preventScroll: true }),
      }),
      [cancelHold, startHold],
    );

    useEffect(() => {
      if (disabled) {
        holdingRef.current = false;
        stopRaf();
        setIsHolding(false);
        setIsLaunched(false);
        setVisualProgress(0);
      }
    }, [disabled, setVisualProgress, stopRaf]);

    useEffect(() => {
      return () => {
        stopRaf();
        if (resetTimerRef.current !== null) {
          window.clearTimeout(resetTimerRef.current);
        }
      };
    }, [stopRaf]);

    const content = (
      <>
        <span className="hold-launch-label">{label}</span>
        <span className="hold-launch-meta">
          <span className="hold-launch-hint">{hint}</span>
          <ArrowUpRight size={14} strokeWidth={2.2} className="hold-launch-arrow" aria-hidden="true" />
        </span>
      </>
    );

    return (
      <button
        ref={buttonRef}
        type="button"
        className={`hold-launch-btn${isHolding ? ' is-holding' : ''}${isLaunched ? ' is-launched' : ''}`}
        aria-label={ariaLabel}
        tabIndex={disabled ? -1 : 0}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          e.stopPropagation();
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore if capture is unsupported
          }
          startHold();
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          cancelHold();
        }}
        onPointerCancel={() => cancelHold()}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault();
            e.stopPropagation();
            startHold();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            cancelHold();
          }
        }}
        onBlur={() => cancelHold()}
      >
        <span className="hold-launch-content">{content}</span>
        <span className="hold-launch-fill-layer" aria-hidden="true">
          {content}
        </span>
      </button>
    );
  },
);
