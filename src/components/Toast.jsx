import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  const styles = {
    info: {
      wrapper: 'border-[#E2E8F0] bg-[#F3E8FF]/95 text-[#121316]',
      icon: <Info className="h-5 w-5 shrink-0 text-[#121316]" />,
      titleColor: 'text-[#121316]',
      msgColor: 'text-slate-700',
    },
    success: {
      wrapper: 'border-[#A7F3D0]/60 bg-[#121316] text-white',
      icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-[#ECFDF5]" />,
      titleColor: 'text-white',
      msgColor: 'text-slate-300',
    },
    warning: {
      wrapper: 'border-[#E2E8F0] bg-[#FEFCE8]/95 text-[#121316]',
      icon: <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />,
      titleColor: 'text-[#121316]',
      msgColor: 'text-slate-700',
    },
  };

  return (
    <div className="fixed right-5 top-20 z-50 max-w-sm">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id || toast.title}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className={`flex items-start gap-3 rounded-2xl border p-3.5 shadow-xl backdrop-blur-md ${
              (styles[toast.type] || styles.info).wrapper
            }`}
          >
            <div className="mt-0.5">{(styles[toast.type] || styles.info).icon}</div>
            <div className="flex-1 text-sm">
              {toast.title && (
                <p className={`font-bold ${(styles[toast.type] || styles.info).titleColor}`}>
                  {toast.title}
                </p>
              )}
              <p
                className={`text-xs leading-relaxed ${
                  (styles[toast.type] || styles.info).msgColor
                }`}
              >
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-black/5 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
