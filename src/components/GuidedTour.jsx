import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  X,
  SkipForward,
  Sparkles,
} from 'lucide-react';

const TOUR_STEPS = [
  {
    id: 'rail',
    targetId: 'left-aspect-rail',
    title: 'Quick Navigation Rail',
    description:
      'Use these short-logo widgets to jump straight to Returns, Shop, Audience, Campaigns, Captions, Metrics, Styles, Alerts, or Help. Hover or click Menu to expand detailed info.',
    tab: null,
  },
  {
    id: 'shop',
    targetId: 'business-profile-card',
    title: 'Shop Profile & Tax Filing Helper',
    description:
      'Enter your business details, pick your AI Engine option, or click "⚡ Load Demo Café". Scroll inside this card for the built-in GST & Tax Filing Helper.',
    tab: null,
  },
  {
    id: 'returns',
    targetId: 'returns-profit-dashboard',
    title: 'Simplified Returns & Profits',
    description:
      'See your marketing spend, expected revenue, estimated profit, and exact strategies driving sales at a glance—without any technical jargon.',
    tab: 'audience',
  },
  {
    id: 'tabs',
    targetId: 'workspace-tabs-bar',
    title: 'Audience, Campaigns & Copy Studio',
    description:
      'Switch tabs to explore customer personas, per-campaign success rates, and our hands-on Social Captions & Promotional Content Studio.',
    tab: 'campaign',
  },
  {
    id: 'styles',
    targetId: 'workspace-tabs-bar',
    title: 'Dark/Light Mode, Styles & Bill Builder',
    description:
      'Open Styles & Bill Studio to toggle Light or Dark Mode (with Ambient Blue or Green light), change fonts/card styles, and build custom customer bills.',
    tab: 'styles',
  },
  {
    id: 'help',
    targetId: 'help-launcher-btn',
    title: '24/7 AI Help & Action Alerts',
    description:
      'Click AI Help anytime to ask marketing or budget questions, and check Alerts on the left rail for important user action reminders.',
    tab: 'audience',
  },
];

export default function GuidedTour({ isOpen, onSkip, onComplete, onSelectTab }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState(null);

  const currentStep = TOUR_STEPS[stepIndex];

  const updateTargetPosition = useCallback(() => {
    if (!isOpen || !currentStep) return;
    const el = document.getElementById(currentStep.targetId);
    if (!el) {
      setTargetRect(null);
      return;
    }
    const rect = el.getBoundingClientRect();
    setTargetRect({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });
  }, [isOpen, currentStep]);

  useEffect(() => {
    if (!isOpen) {
      setStepIndex(0);
      return;
    }
    if (currentStep?.tab && onSelectTab) {
      onSelectTab(currentStep.tab);
    }

    const el = document.getElementById(currentStep.targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const timer = setTimeout(updateTargetPosition, 220);
    window.addEventListener('resize', updateTargetPosition);
    window.addEventListener('scroll', updateTargetPosition, true);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateTargetPosition);
      window.removeEventListener('scroll', updateTargetPosition, true);
    };
  }, [isOpen, stepIndex, currentStep, onSelectTab, updateTargetPosition]);

  if (!isOpen || !currentStep) return null;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  // Compute safe popover coordinates inside the viewport
  const getPopoverStyle = () => {
    if (!targetRect || typeof window === 'undefined') {
      return {
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      };
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(360, vw - 24);
    const cardH = 240;

    let left = targetRect.left + targetRect.width + 18;
    let top = targetRect.top;

    // If right side overflows, try left side, else center horizontally below/above
    if (left + cardW > vw - 16) {
      const tryLeft = targetRect.left - cardW - 18;
      if (tryLeft >= 16) {
        left = tryLeft;
      } else {
        left = Math.max(12, Math.min(vw - cardW - 12, targetRect.left));
        const belowTop = targetRect.top + targetRect.height + 16;
        top =
          belowTop + cardH <= vh - 16
            ? belowTop
            : Math.max(76, targetRect.top - cardH - 16);
      }
    }

    top = Math.max(76, Math.min(vh - cardH - 16, top));

    return {
      top: `${top}px`,
      left: `${left}px`,
      width: `${cardW}px`,
    };
  };

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (!isFirst) {
      setStepIndex((prev) => prev - 1);
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="MarketMate AI Guided Tour"
        className="fixed inset-0 z-[60]"
      >
        {/* Dimmed Backdrop / Spotlight Cutout */}
        {targetRect ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              top: Math.max(4, targetRect.top - 6),
              left: Math.max(4, targetRect.left - 6),
              width: targetRect.width + 12,
              height: targetRect.height + 12,
            }}
            className="pointer-events-none fixed rounded-2xl border-2 border-[#7DD3FC] shadow-[0_0_0_9999px_rgba(18,19,22,0.68),0_0_28px_rgba(125,211,252,0.85)] transition-all duration-300"
          />
        ) : (
          <div className="fixed inset-0 bg-[#121316]/70 backdrop-blur-[2px]" />
        )}

        {/* Interactive Tour Popover Card */}
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={getPopoverStyle()}
          className="fixed z-[61] overflow-hidden rounded-2xl border border-[#BAE6FD]/80 bg-[#121316] p-4 text-white shadow-[0_0_32px_rgba(125,211,252,0.55)]"
        >
          {/* Top Row: Step Pill & Close */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD]/50 bg-[#E0F2FE]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#BAE6FD]">
              <Compass className="h-3.5 w-3.5" />
              <span>
                Quick Tour • Step {stepIndex + 1} of {TOUR_STEPS.length}
              </span>
            </span>

            <button
              type="button"
              onClick={onSkip}
              aria-label="Skip guided tour"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Title & Description */}
          <h3 className="text-sm font-extrabold text-white">{currentStep.title}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {currentStep.description}
          </p>

          {/* Progress Dots */}
          <div className="mt-3.5 flex items-center gap-1.5">
            {TOUR_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === stepIndex
                    ? 'w-5 bg-[#7DD3FC]'
                    : idx < stepIndex
                    ? 'w-2 bg-[#A7F3D0]'
                    : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Actions: Skip Tour | Back | Next */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={onSkip}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <SkipForward className="h-3.5 w-3.5" />
              <span>Skip Tour</span>
            </button>

            <div className="flex items-center gap-2">
              {!isFirst && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-xl border border-[#BAE6FD]/80 bg-[#BAE6FD] px-3.5 py-1.5 text-[11px] font-extrabold text-[#121316] transition hover:bg-white"
              >
                {isLast ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Finish Tour</span>
                  </>
                ) : (
                  <>
                    <span>Next</span>
                    <ArrowRight className="h-3 w-3" />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
