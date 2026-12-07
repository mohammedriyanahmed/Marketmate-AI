import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  X,
  CheckCircle2,
  Trophy,
  TrendingUp,
  CheckCheck,
  Trash2,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Check,
} from 'lucide-react';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'action', label: 'Action Alerts' },
  { id: 'task', label: 'Tasks' },
  { id: 'milestone', label: 'Milestones' },
  { id: 'figure', label: 'Key Figures' },
];

const TYPE_STYLES = {
  action: {
    label: 'Action Needed',
    icon: AlertTriangle,
    pastel: 'bg-[#FFF1F2]/90',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    iconColor: 'text-rose-600',
  },
  task: {
    label: 'Task Done',
    icon: CheckCircle2,
    pastel: 'bg-[#ECFDF5]/85',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    iconColor: 'text-emerald-700',
  },
  milestone: {
    label: 'Milestone',
    icon: Trophy,
    pastel: 'bg-[#FEFCE8]/90',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    iconColor: 'text-amber-600',
  },
  figure: {
    label: 'Key Figure',
    icon: TrendingUp,
    pastel: 'bg-[#E0F2FE]/85',
    badge: 'bg-sky-100 text-sky-900 border-sky-200',
    iconColor: 'text-sky-700',
  },
};

export default function NotificationCenter({
  isOpen,
  onClose,
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onClearAll,
  activeProfile,
  marketingPlan,
  simulateDropoff,
  onQuickAction,
  onCompleteActionAlert,
  dismissedActionIds = [],
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered =
    activeFilter === 'all'
      ? notifications
      : notifications.filter((n) => n.type === activeFilter);

  const activeScenario = simulateDropoff
    ? marketingPlan?.analytics?.week2Dropoff
    : marketingPlan?.analytics?.baseline;

  const taskCount = notifications.filter((n) => n.type === 'task').length;
  const milestoneCount = notifications.filter((n) => n.type === 'milestone').length;
  const primaryOffer = marketingPlan?.promotionalOffers?.[0];

  const userActionAlerts = [
    ...(simulateDropoff
      ? [
          {
            id: 'action-dropoff-fix',
            urgency: 'Urgent',
            title: 'Walk-in redemptions dropped to 1.4%',
            detail:
              'Shift ₹1,500 from broad Reels to a 1-tap WhatsApp flash deal to recover walk-ins.',
            ctaLabel: 'Fix Funnel Now',
            actionType: 'go-analytics',
            highlight: true,
          },
        ]
      : []),
    {
      id: 'action-launch-whatsapp',
      urgency: 'High Impact',
      title: 'Send Top-Converting WhatsApp Deal (88% Success)',
      detail: `Customize and copy your ${
        activeProfile?.businessName || 'Brew & Crumb'
      } broadcast in the studio.`,
      ctaLabel: 'Open Copy Studio',
      actionType: 'go-studio',
      highlight: !simulateDropoff,
    },
    {
      id: 'action-share-code',
      urgency: 'Next Step',
      title: `Activate Promo Code ${primaryOffer?.promoCode || 'PROBREW20'}`,
      detail:
        'Copy your morning or happy-hour discount code and share with local customers.',
      ctaLabel: 'View Promo Offers',
      actionType: 'go-audience',
      highlight: false,
    },
  ].filter((alert) => !dismissedActionIds.includes(alert.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#121316]/25 backdrop-blur-[2px]"
          />

          {/* Slide-Out Notification Center Drawer */}
          <motion.aside
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Notification Center"
            className="fixed bottom-4 right-4 top-20 z-50 flex w-[420px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-[#BAE6FD]/70 bg-[#FAF9F6]/95 shadow-[0_0_32px_rgba(125,211,252,0.45)] backdrop-blur-xl"
          >
            {/* Dark Obsidian Header */}
            <div className="border-b border-white/10 bg-[#121316] p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BAE6FD]/60 bg-[#E0F2FE]/15 text-[#BAE6FD] shadow-[0_0_14px_rgba(125,211,252,0.5)]">
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-extrabold tracking-tight">
                        Alerts & Notification Center
                      </h2>
                      {unreadCount > 0 && (
                        <span className="rounded-full bg-[#BAE6FD] px-2 py-0.5 text-[10px] font-extrabold text-[#121316]">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      User action alerts, completed tasks, milestones & figures
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Notification Center"
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Important Figures Snapshot Strip */}
              <div className="mt-3.5 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-2 text-center">
                  <p className="text-[10px] font-semibold text-slate-400">Tasks Done</p>
                  <p className="text-sm font-extrabold text-[#A7F3D0]">{taskCount}</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-2 text-center">
                  <p className="text-[10px] font-semibold text-slate-400">Milestones</p>
                  <p className="text-sm font-extrabold text-[#FEFCE8]">
                    {milestoneCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-2 text-center">
                  <p className="text-[10px] font-semibold text-slate-400">Live ROI</p>
                  <p className="text-sm font-extrabold text-[#BAE6FD]">
                    {activeScenario?.kpis?.projectedROI?.value || '3.2x'}
                  </p>
                </div>
              </div>
            </div>

            {/* Category Filters & Actions */}
            <div className="space-y-2.5 border-b border-[#E2E8F0] bg-white/80 px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {FILTERS.map((f) => {
                  const isSelected = activeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFilter(f.id)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
                        isSelected
                          ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_14px_rgba(125,211,252,0.6)]'
                          : 'border-[#E2E8F0] bg-[#FAF9F6] text-[#121316] hover:bg-[#E0F2FE]/70'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-500">
                  {activeProfile?.businessName || 'Brew & Crumb'} • {filtered.length}{' '}
                  updates
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 font-bold text-[#121316] hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Mark all read</span>
                  </button>
                  {notifications.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-rose-600"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Scrollable Body: Important User Action Alerts + Activity Feed */}
            <div className="flex-1 space-y-4 overflow-y-auto p-3.5">
              {/* Important User Action Alerts Section */}
              {userActionAlerts.length > 0 && (
                <section aria-label="Important User Action Alerts" className="space-y-2">
                  <div className="flex items-center justify-between px-0.5">
                    <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#121316]">
                      <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                      Important User Action Alerts
                    </h3>
                    <span className="rounded-full border border-rose-200 bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-rose-800">
                      {userActionAlerts.length} Pending
                    </span>
                  </div>

                  <div className="space-y-2">
                    {userActionAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className={`rounded-2xl border p-3 transition-all ${
                          alert.highlight
                            ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_18px_rgba(125,211,252,0.45)]'
                            : 'border-[#E2E8F0] bg-[#FFF1F2]/75 text-[#121316]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                alert.highlight
                                  ? 'bg-[#BAE6FD]/20 text-[#BAE6FD]'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {alert.urgency}
                            </span>
                            <p className="text-xs font-bold leading-snug">{alert.title}</p>
                            <p
                              className={`text-[11px] leading-relaxed ${
                                alert.highlight ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {alert.detail}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onCompleteActionAlert?.(alert)}
                            title="Mark action done"
                            aria-label={`Mark ${alert.title} as done`}
                            className={`shrink-0 rounded-lg border p-1.5 transition ${
                              alert.highlight
                                ? 'border-white/20 bg-white/10 text-[#A7F3D0] hover:bg-white/20'
                                : 'border-[#E2E8F0] bg-white text-emerald-700 hover:bg-[#121316] hover:text-white'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => onQuickAction?.(alert.actionType)}
                            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition ${
                              alert.highlight
                                ? 'border-[#BAE6FD]/70 bg-[#E0F2FE] text-[#121316] hover:bg-white'
                                : 'border-[#E2E8F0] bg-[#121316] text-white hover:bg-[#1e2026]'
                            }`}
                          >
                            <span>{alert.ctaLabel}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Activity & Milestones Feed */}
              <section className="space-y-2">
                <h3 className="px-0.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Recent Updates & Figures
                </h3>

                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E2E8F0] bg-white/60 p-6 text-center">
                    <Sparkles className="mb-2 h-6 w-6 text-slate-400" />
                    <p className="text-xs font-bold text-[#121316]">All caught up!</p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Actions like generating plans, copying promo codes, or toggling
                      metrics will appear here.
                    </p>
                  </div>
                ) : (
                  filtered.map((item) => {
                    const cfg = TYPE_STYLES[item.type] || TYPE_STYLES.task;
                    const TypeIcon = cfg.icon;
                    return (
                      <motion.article
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => onMarkRead(item.id)}
                        className={`cursor-pointer rounded-2xl border p-3.5 transition-all ${
                          !item.read
                            ? 'border-[#BAE6FD]/85 bg-white shadow-[0_0_16px_rgba(125,211,252,0.35)]'
                            : `border-[#E2E8F0] ${cfg.pastel} opacity-90 hover:opacity-100`
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white">
                            <TypeIcon className={`h-4 w-4 ${cfg.iconColor}`} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span
                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${cfg.badge}`}
                              >
                                {cfg.label}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-medium text-slate-500">
                                  {item.time}
                                </span>
                                {!item.read && (
                                  <span
                                    aria-label="Unread"
                                    className="h-2 w-2 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.8)]"
                                  />
                                )}
                              </div>
                            </div>

                            <h4 className="mt-1 text-xs font-bold text-[#121316]">
                              {item.title}
                            </h4>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-700">
                              {item.message}
                            </p>

                            {item.metricHighlight && (
                              <div className="mt-2 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-extrabold text-[#121316]">
                                {item.metricHighlight}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    );
                  })
                )}
              </section>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
