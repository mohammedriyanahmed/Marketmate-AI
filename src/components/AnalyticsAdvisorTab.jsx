import { motion } from 'framer-motion';
import {
  Eye,
  MousePointerClick,
  Ticket,
  TrendingUp,
  TrendingDown,
  AlertOctagon,
  Lightbulb,
  ArrowUpRight,
  Activity,
  Users,
  HeartHandshake,
  Store,
  CheckCircle2,
} from 'lucide-react';

const KPI_CONFIG = [
  {
    key: 'estimatedReach',
    icon: Eye,
    defaultLabel: 'Estimated Reach',
    plainEnglish: 'People who saw your shop',
    pastelBg: 'bg-[#F3E8FF]/75',
  },
  {
    key: 'engagementRate',
    icon: MousePointerClick,
    defaultLabel: 'Engagement Rate',
    plainEnglish: 'People who liked or replied',
    pastelBg: 'bg-[#ECFDF5]/80',
  },
  {
    key: 'couponRedemptions',
    icon: Ticket,
    defaultLabel: 'Coupon Redemptions',
    plainEnglish: 'Deals actually claimed in-store',
    pastelBg: 'bg-[#FFF1F2]/80',
  },
  {
    key: 'projectedROI',
    icon: TrendingUp,
    defaultLabel: 'Projected ROI',
    plainEnglish: 'Money earned back per ₹1 spent',
    pastelBg: 'bg-[#FEFCE8]/85',
  },
];

function parseDisplayNumber(val, fallback) {
  if (typeof val !== 'string') return fallback;
  const numeric = parseFloat(val.replace(/[^0-9.]/g, ''));
  return Number.isFinite(numeric) ? numeric : fallback;
}

export default function AnalyticsAdvisorTab({
  analytics = {},
  simulateDropoff,
  onToggleDropoff,
}) {
  const activeScenario = simulateDropoff
    ? analytics.week2Dropoff || analytics.baseline || {}
    : analytics.baseline || {};

  const kpis = activeScenario.kpis || {};
  const advisorInsights = activeScenario.advisorInsights || [];

  // Derive visual, non-technical metrics directly from the active scenario
  const reachNum = parseDisplayNumber(
    kpis.estimatedReach?.value,
    simulateDropoff ? 12400 : 8450
  );
  const engagementPct = parseDisplayNumber(
    kpis.engagementRate?.value,
    simulateDropoff ? 6.1 : 5.4
  );
  const redemptionPct = parseDisplayNumber(
    kpis.couponRedemptions?.value,
    simulateDropoff ? 1.4 : 4.8
  );

  const interestedCount = Math.max(
    1,
    Math.round((reachNum * engagementPct) / 100)
  );
  const walkInClaims = Math.max(
    1,
    Math.round((interestedCount * redemptionPct) / 34)
  );

  const healthScore = simulateDropoff ? 38 : 84;
  const ringCircumference = 2 * Math.PI * 44;
  const ringOffset =
    ringCircumference - (healthScore / 100) * ringCircumference;

  const funnelStages = [
    {
      label: '1. Saw Your Posts & Maps',
      countText: `${reachNum.toLocaleString('en-IN')} locals`,
      barPct: 100,
      barColor: 'bg-[#7DD3FC]',
      bgTint: 'bg-[#E0F2FE]/80',
      icon: Users,
    },
    {
      label: '2. Liked, Saved or Asked',
      countText: `${interestedCount.toLocaleString('en-IN')} interested`,
      barPct: simulateDropoff ? 64 : 58,
      barColor: 'bg-[#C4B5FD]',
      bgTint: 'bg-[#F3E8FF]/80',
      icon: HeartHandshake,
    },
    {
      label: '3. Walked In & Claimed Deal',
      countText: `${walkInClaims.toLocaleString('en-IN')} store visits`,
      barPct: simulateDropoff ? 16 : 42,
      barColor: simulateDropoff ? 'bg-rose-500' : 'bg-emerald-500',
      bgTint: simulateDropoff ? 'bg-[#FFF1F2]/90' : 'bg-[#ECFDF5]/90',
      icon: Store,
    },
  ];

  const channelBreakdown = simulateDropoff
    ? [
        { name: 'WhatsApp Deals', share: 48, note: 'Most walk-ins', color: 'bg-emerald-500' },
        { name: 'Google Maps', share: 26, note: 'Steady searchers', color: 'bg-[#7DD3FC]' },
        { name: 'In-Store QR', share: 16, note: 'Repeat buyers', color: 'bg-[#C4B5FD]' },
        { name: 'Instagram Reels', share: 10, note: 'High views, few visits', color: 'bg-rose-400' },
      ]
    : [
        { name: 'WhatsApp Deals', share: 38, note: 'Fastest replies', color: 'bg-emerald-500' },
        { name: 'Instagram Reels', share: 27, note: 'Local discovery', color: 'bg-[#7DD3FC]' },
        { name: 'Google Maps', share: 21, note: 'Walk-in directions', color: 'bg-[#C4B5FD]' },
        { name: 'In-Store QR', share: 14, note: 'Loyalty reviews', color: 'bg-amber-400' },
      ];

  return (
    <div className="space-y-6">
      {/* Top Interactive Demo Toggle Bar */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 backdrop-blur-md transition-all duration-300 sm:flex-row sm:items-center ${
          simulateDropoff
            ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_24px_rgba(125,211,252,0.65)]'
            : 'border-[#E2E8F0] bg-[#FEFCE8]/85 text-[#121316] shadow-sm'
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              simulateDropoff
                ? 'border-[#BAE6FD]/50 bg-white/10 text-[#BAE6FD]'
                : 'border-[#E2E8F0] bg-white text-[#121316]'
            }`}
          >
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`text-sm font-bold ${
                  simulateDropoff ? 'text-white' : 'text-[#121316]'
                }`}
              >
                Campaign Performance Simulator
              </h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  simulateDropoff
                    ? 'border-[#BAE6FD]/50 bg-white/10 text-[#BAE6FD]'
                    : 'border-[#E2E8F0] bg-[#ECFDF5] text-[#121316]'
                }`}
              >
                {simulateDropoff ? 'Week 2 Bottleneck Active' : 'Week 1 Healthy Forecast'}
              </span>
            </div>
            <p
              className={`mt-0.5 text-xs ${
                simulateDropoff ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {simulateDropoff
                ? 'Many people are watching Reels online, but fewer are walking into the shop.'
                : 'Toggle to simulate a Week 2 slow-down and see simple visual fixes below.'}
            </p>
          </div>
        </div>

        {/* Toggle Switch */}
        <label
          className={`flex cursor-pointer select-none items-center gap-3 self-start rounded-xl border px-3.5 py-2 shadow-sm transition-colors sm:self-center ${
            simulateDropoff
              ? 'border-white/15 bg-white/10 text-white'
              : 'border-[#E2E8F0] bg-white/90 text-[#121316]'
          }`}
        >
          <span className="text-xs font-semibold">Simulate Week 2 Drop-off</span>
          <motion.button
            type="button"
            role="switch"
            aria-checked={simulateDropoff}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggleDropoff(!simulateDropoff)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              simulateDropoff
                ? 'border-[#BAE6FD]/60 bg-[#7DD3FC]/30 focus:ring-white'
                : 'border-[#E2E8F0] bg-slate-200 focus:ring-[#121316]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full shadow transition-transform ${
                simulateDropoff
                  ? 'translate-x-6 bg-[#BAE6FD]'
                  : 'translate-x-1 bg-[#121316]'
              }`}
            />
          </motion.button>
        </label>
      </motion.div>

      {/* 4 KPI Metric Cards with Plain-English Explanations */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {KPI_CONFIG.map(
          ({ key, icon: Icon, defaultLabel, plainEnglish, pastelBg }, idx) => {
            const metric = kpis[key] || {
              label: defaultLabel,
              value: '—',
              numericProgress: 50,
              trend: 'N/A',
              trendPositive: true,
              subtext: '',
            };

            const progress = Math.max(
              8,
              Math.min(100, Number(metric.numericProgress) || 0)
            );
            const isPositive = metric.trendPositive !== false;

            return (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`flex flex-col justify-between rounded-2xl border border-[#E2E8F0] ${pastelBg} p-5 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block text-xs font-bold text-[#121316]">
                        {metric.label || defaultLabel}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-slate-600">
                        {plainEnglish}
                      </span>
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/85 text-[#121316]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-2xl font-extrabold tracking-tight text-[#121316]">
                      {metric.value}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isPositive
                          ? 'border-emerald-200 bg-white/85 text-emerald-800'
                          : 'border-rose-200 bg-[#121316] text-[#FFF1F2]'
                      }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3 shrink-0" />
                      ) : (
                        <TrendingDown className="h-3 w-3 shrink-0" />
                      )}
                      {metric.trend}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#E2E8F0]/70 bg-white/75">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${progress}%` }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full ${
                        isPositive ? 'bg-[#121316]' : 'bg-rose-500'
                      }`}
                    />
                  </div>
                  {metric.subtext && (
                    <p className="mt-2 text-[11px] font-medium text-slate-600">
                      {metric.subtext}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          }
        )}
      </section>

      {/* Eye-Pleasing Visual Story Section (Zero Technicality) */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Card A: Overall Health Score Ring */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#E0F2FE]/65 p-5 text-center shadow-sm backdrop-blur-md lg:col-span-4"
        >
          <div className="w-full text-left">
            <h4 className="text-sm font-bold text-[#121316]">
              Simple Health Score
            </h4>
            <p className="text-[11px] text-slate-600">
              One quick score showing how well ads bring walk-ins
            </p>
          </div>

          <div className="relative my-4 flex h-32 w-32 items-center justify-center">
            <svg className="h-32 w-32 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#FFFFFF"
                strokeWidth="10"
                fill="none"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                stroke={simulateDropoff ? '#F43F5E' : '#121316'}
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{ strokeDashoffset: ringOffset }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-[#121316]">
                {healthScore}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                out of 100
              </span>
            </div>
          </div>

          <div className="w-full rounded-xl border border-[#E2E8F0] bg-white/85 px-3 py-2.5 text-xs">
            <p className="flex items-center justify-center gap-1.5 font-bold text-[#121316]">
              {simulateDropoff ? (
                <>
                  <AlertOctagon className="h-3.5 w-3.5 text-rose-600" />
                  <span>Needs Store-Visit Boost</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Healthy Customer Flow</span>
                </>
              )}
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              {simulateDropoff
                ? 'Views are high, but offers need a 1-tap WhatsApp push.'
                : 'Strong balance between online views and actual shop visits.'}
            </p>
          </div>
        </motion.article>

        {/* Card B: Visual Customer Journey Funnel */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white/80 p-5 shadow-sm backdrop-blur-md lg:col-span-4"
        >
          <div>
            <h4 className="text-sm font-bold text-[#121316]">
              How Views Become Visits
            </h4>
            <p className="text-[11px] text-slate-600">
              Visual customer path from seeing your post to buying
            </p>
          </div>

          <div className="my-4 space-y-3">
            {funnelStages.map((stage, i) => {
              const StageIcon = stage.icon;
              return (
                <div
                  key={stage.label}
                  className={`rounded-xl border border-[#E2E8F0] ${stage.bgTint} p-2.5`}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-1.5 font-bold text-[#121316]">
                      <StageIcon className="h-3.5 w-3.5 text-slate-700" />
                      {stage.label}
                    </span>
                    <span className="font-extrabold text-[#121316]">
                      {stage.countText}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/85">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.barPct}%` }}
                      transition={{
                        duration: 0.7,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full ${stage.barColor}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] font-medium text-slate-600">
            {simulateDropoff
              ? 'Notice the sharp drop at Step 3 — viewers need an easier walk-in deal.'
              : 'Healthy conversion from local views to store visits.'}
          </p>
        </motion.article>

        {/* Card C: Where Customers Came From (Channel Visual Bars) */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/65 p-5 shadow-sm backdrop-blur-md lg:col-span-4"
        >
          <div>
            <h4 className="text-sm font-bold text-[#121316]">
              Where Walk-Ins Came From
            </h4>
            <p className="text-[11px] text-slate-600">
              Share of real shop visits by channel
            </p>
          </div>

          <div className="my-4 space-y-3">
            {channelBreakdown.map((ch, i) => (
              <div key={ch.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#121316]">{ch.name}</span>
                  <span className="text-[11px] font-semibold text-slate-600">
                    {ch.share}% • {ch.note}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#E2E8F0]/70 bg-white/85">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ch.share}%` }}
                    transition={{
                      duration: 0.7,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full rounded-full ${ch.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white/85 px-3 py-2 text-[11px] font-semibold text-[#121316]">
            Top Driver: <span className="text-emerald-700">WhatsApp Deals</span> brings the most direct walk-ins.
          </div>
        </motion.article>
      </section>

      {/* AI Optimization Advisor Panel — Selective Dark Theme (#121316) */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-2xl border bg-[#121316] p-5 text-white shadow-xl transition-colors duration-300 ${
          simulateDropoff ? 'border-[#BAE6FD]/80 shadow-[0_0_24px_rgba(125,211,252,0.5)]' : 'border-[#BAE6FD]/50'
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BAE6FD]/60 bg-[#E0F2FE] text-[#121316]">
              <Lightbulb className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Optimization Advisor</h3>
              <p className="text-xs text-slate-300">
                {simulateDropoff
                  ? 'Clear plain-English steps to turn online views into shop visits'
                  : 'Simple proactive tips to grow your monthly sales'}
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#BAE6FD]/50 bg-[#E0F2FE]/15 px-3 py-1 text-xs font-semibold text-[#BAE6FD]">
            {advisorInsights.length} Actionable Fixes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {advisorInsights.map((insight, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertOctagon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      simulateDropoff ? 'text-[#FECDD3]' : 'text-[#FEFCE8]'
                    }`}
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      What&apos;s Happening
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-white">
                      {insight.issueDetected}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#A7F3D0]/30 bg-[#ECFDF5]/10 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#A7F3D0]">
                    Recommended Action
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-100">
                    {insight.actionableFix}
                  </p>
                </div>
              </div>

              {insight.impactTag && (
                <div className="mt-3 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD]/40 bg-[#E0F2FE]/15 px-2.5 py-1 text-[11px] font-semibold text-[#BAE6FD]">
                    <ArrowUpRight className="h-3 w-3" />
                    {insight.impactTag}
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
