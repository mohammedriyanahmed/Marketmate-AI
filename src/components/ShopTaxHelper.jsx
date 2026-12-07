import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  ChevronDown,
  ChevronUp,
  CheckSquare,
  Square,
  Receipt,
  Calendar,
  ShieldCheck,
} from 'lucide-react';

const CATEGORY_TAX_RULES = {
  'Café & Bakery': {
    slabLabel: '5% GST (Restaurant / Café)',
    regularRate: 5,
    compositionRate: 5,
    tip: 'Food & beverage dine-in/takeaway typically attracts 5% GST without ITC; packaged bakery snacks may vary (5%–12%).',
  },
  'Cloud Kitchen': {
    slabLabel: '5% GST (Cloud Kitchen)',
    regularRate: 5,
    compositionRate: 5,
    tip: 'Aggregator orders (Swiggy/Zomato) collect 5% GST under Sec 9(5); keep direct-order bills separate for filing.',
  },
  'Salon & Spa': {
    slabLabel: '18% GST (Beauty & Wellness)',
    regularRate: 18,
    compositionRate: 6,
    tip: 'Salon services attract 18% GST under Regular scheme; Composition scheme for services allows a flat 6% rate.',
  },
  'Boutique Gym': {
    slabLabel: '18% GST (Fitness Services)',
    regularRate: 18,
    compositionRate: 6,
    tip: 'Gym memberships attract 18% GST if above threshold. Regular GST lets you claim 18% ITC on equipment & ad bills.',
  },
  'Local Retail': {
    slabLabel: '5% – 12% GST (Retail Goods)',
    regularRate: 12,
    compositionRate: 1,
    tip: 'Small retail traders under ₹1.5 Cr can opt for 1% Composition GST; goods turnover exemption applies up to ₹40L.',
  },
  'Home-Based Business': {
    slabLabel: 'Exempt / 5% MSME Slab',
    regularRate: 5,
    compositionRate: 1,
    tip: 'Below ₹20L (services) or ₹40L (goods) intra-state turnover, GST registration is optional unless selling inter-state.',
  },
};

const SCHEMES = [
  { id: 'exempt', label: 'Below Limit' },
  { id: 'composition', label: 'Composition' },
  { id: 'regular', label: 'Regular GST' },
];

export default function ShopTaxHelper({
  category,
  budget,
  expectedRevenue,
  onOpenBillBuilder,
  onNotify,
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [scheme, setScheme] = useState('regular');
  const [gstin, setGstin] = useState('');
  const [checkedSteps, setCheckedSteps] = useState([true, false, false]);

  const rule =
    CATEGORY_TAX_RULES[category] || CATEGORY_TAX_RULES['Café & Bakery'];

  const monthlyBudget = Math.max(500, Number(budget) || 5000);
  const monthlySales = Math.max(monthlyBudget, Number(expectedRevenue) || 16000);

  const effectiveRate =
    scheme === 'exempt'
      ? 0
      : scheme === 'composition'
      ? rule.compositionRate
      : rule.regularRate;

  const estimatedTax = Math.round((monthlySales * effectiveRate) / 100);
  const adSpendItc =
    scheme === 'regular' ? Math.round(monthlyBudget * 0.18) : 0;
  const netPayable = Math.max(0, estimatedTax - adSpendItc);

  const dueSchedule =
    scheme === 'exempt'
      ? 'Annual ITR (July 31) — No monthly GST'
      : scheme === 'composition'
      ? 'CMP-08 quarterly (18th after quarter)'
      : 'GSTR-1 (11th) & GSTR-3B (20th monthly)';

  const checklistItems = [
    'Save itemized customer bills & receipts',
    'Download Meta / Google Ads GST invoice for 18% ITC',
    scheme === 'exempt'
      ? 'Track total annual turnover vs ₹20L/₹40L limit'
      : `Prepare ${scheme === 'composition' ? 'CMP-08' : 'GSTR-1 & 3B'} summary`,
  ];

  const toggleCheck = (idx) => {
    setCheckedSteps((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      if (next[idx]) {
        onNotify?.({
          type: 'task',
          title: 'Tax Filing Task Checked',
          message: checklistItems[idx],
          metricHighlight: `${next.filter(Boolean).length}/3 Ready`,
        });
      }
      return next;
    });
  };

  return (
    <div
      id="shop-tax-helper"
      className="border-t border-[#E2E8F0] bg-[#E0F2FE]/45 px-5 py-4 dark:border-white/10 dark:bg-white/[0.03]"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 text-left"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#BAE6FD] bg-[#121316] text-[#BAE6FD]">
            <FileText className="h-3.5 w-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold text-[#121316] dark:text-white">
              Tax & GST Filing Helper
            </h3>
            <p className="text-[10px] text-slate-600 dark:text-slate-400">
              {rule.slabLabel}
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-slate-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-500" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3">
              {/* Tax Scheme Selector */}
              <div className="grid grid-cols-3 gap-1.5">
                {SCHEMES.map((s) => {
                  const active = scheme === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScheme(s.id)}
                      className={`rounded-lg border px-2 py-1.5 text-[10px] font-bold transition ${
                        active
                          ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_12px_rgba(125,211,252,0.5)]'
                          : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:bg-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {/* Optional GSTIN */}
              {scheme !== 'exempt' && (
                <div>
                  <label
                    htmlFor="shop-gstin"
                    className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    Shop GSTIN (Optional)
                  </label>
                  <input
                    id="shop-gstin"
                    type="text"
                    maxLength={15}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="e.g., 29ABCDE1234F1Z5"
                    className="w-full rounded-lg border border-[#E2E8F0] bg-white/90 px-2.5 py-1.5 font-mono text-[11px] text-[#121316] placeholder-slate-400"
                  />
                </div>
              )}

              {/* Live Tax Estimate Box */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white/90 p-3 text-[11px] dark:border-white/15 dark:bg-[#0B0C0F]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Est. Monthly Sales</span>
                  <span className="font-bold text-[#121316]">
                    ₹{monthlySales.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-slate-600">
                    Output Tax ({effectiveRate}%)
                  </span>
                  <span className="font-bold text-[#121316]">
                    ₹{estimatedTax.toLocaleString('en-IN')}
                  </span>
                </div>
                {scheme === 'regular' && (
                  <div className="mt-1 flex items-center justify-between text-emerald-700">
                    <span>Ad Spend ITC (18%)</span>
                    <span className="font-bold">
                      -₹{adSpendItc.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                <div className="mt-2 flex items-center justify-between border-t border-[#E2E8F0] pt-1.5 font-extrabold text-[#121316]">
                  <span>Est. Net Payable</span>
                  <span>₹{netPayable.toLocaleString('en-IN')}</span>
                </div>
                <p className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-sky-800 dark:text-[#BAE6FD]">
                  <Calendar className="h-3 w-3 shrink-0" />
                  <span>{dueSchedule}</span>
                </p>
              </div>

              {/* Category Tip */}
              <p className="rounded-xl border border-[#E2E8F0] bg-[#FEFCE8]/90 p-2.5 text-[10px] leading-relaxed text-[#121316]">
                <ShieldCheck className="mr-1 inline h-3 w-3 text-emerald-700" />
                {rule.tip}
              </p>

              {/* 3-Step Filing Checklist */}
              <div className="space-y-1.5">
                {checklistItems.map((label, idx) => {
                  const done = checkedSteps[idx];
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className="flex w-full items-start gap-2 rounded-lg border border-[#E2E8F0] bg-white/80 px-2.5 py-1.5 text-left text-[11px] transition hover:bg-white"
                    >
                      {done ? (
                        <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={
                          done
                            ? 'font-medium text-slate-500 line-through'
                            : 'font-semibold text-[#121316]'
                        }
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Shortcut to Bill Builder */}
              {onOpenBillBuilder && (
                <button
                  type="button"
                  onClick={onOpenBillBuilder}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#BAE6FD]/80 bg-[#121316] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[#1e222b]"
                >
                  <Receipt className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  <span>Open GST Bill & Invoice Builder</span>
                </button>
              )}

              <p className="text-[9px] leading-snug text-slate-500">
                Planning estimate only — confirm final returns with your CA or gst.gov.in.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
