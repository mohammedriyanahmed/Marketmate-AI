import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Store,
  Users,
  CalendarDays,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Pin,
  MessageCircleQuestion,
  Wand2,
  Bell,
  Palette,
  Sun,
  Moon,
  Compass,
} from 'lucide-react';

export default function LeftAspectRail({
  activeTab,
  onSelectTab,
  activeProfile,
  marketingPlan,
  simulateDropoff,
  session,
  onLogout,
  onFocusSection,
  isChatOpen,
  onOpenChat,
  isNotifOpen,
  unreadNotifications = 0,
  onOpenNotifications,
  themeMode,
  onToggleThemeMode,
  darkAmbientColor,
  onReplayTour,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [selectedAspect, setSelectedAspect] = useState('overview');

  const isExpanded = isHovered || isPinned;

  const activeScenario = simulateDropoff
    ? marketingPlan?.analytics?.week2Dropoff
    : marketingPlan?.analytics?.baseline;

  const personas = marketingPlan?.customerGroups || [];
  const offers = marketingPlan?.promotionalOffers || [];
  const timeline = marketingPlan?.campaignTimeline || [];
  const insights = activeScenario?.advisorInsights || [];

  const aspects = [
    {
      id: 'overview',
      shortLabel: 'Returns',
      title: 'Returns & Profit Overview',
      icon: Sparkles,
      pastel: 'bg-[#F3E8FF]',
      badge: `ROI: ${activeScenario?.kpis?.projectedROI?.value || '3.2x'}`,
      summary: `${activeProfile?.businessName || 'Brew & Crumb'} • ₹${Number(
        activeProfile?.budget || 5000
      ).toLocaleString('en-IN')}/mo`,
      details:
        'Simplified returns, expected revenue, profit breakdown & strategies used.',
      isActive: selectedAspect === 'overview',
      onClick: () => {
        setSelectedAspect('overview');
        onFocusSection('returns-profit-dashboard');
      },
    },
    {
      id: 'profile',
      shortLabel: 'Shop',
      title: 'Business Profile',
      icon: Store,
      pastel: 'bg-[#FEFCE8]',
      badge: activeProfile?.category || 'Café & Bakery',
      summary: activeProfile?.location || 'Bidar, Karnataka',
      details: `Hero product: ${
        activeProfile?.heroProduct || 'Artisanal Cold Brew & High-Protein Brownies'
      }`,
      isActive: selectedAspect === 'profile',
      onClick: () => {
        setSelectedAspect('profile');
        onFocusSection('business-profile-card');
      },
    },
    {
      id: 'audience',
      shortLabel: 'Audience',
      title: 'Audience & Offers',
      icon: Users,
      pastel: 'bg-[#ECFDF5]',
      badge: `${personas.length} Personas • ${offers.length} Offers`,
      summary: personas.map((p) => p.name).slice(0, 2).join(', ') || '3 Customer Groups',
      details:
        offers.length > 0
          ? `Promo Codes: ${offers.map((o) => o.promoCode).join(', ')}`
          : 'Tailored local customer groups & discount hooks.',
      isActive: activeTab === 'audience',
      onClick: () => {
        setSelectedAspect('audience');
        onSelectTab('audience');
      },
    },
    {
      id: 'campaign',
      shortLabel: 'Campaign',
      title: 'Campaign & Social Copy',
      icon: CalendarDays,
      pastel: 'bg-[#FFF1F2]',
      badge: `${timeline.length}-Day Sprint`,
      summary: 'Instagram Reel • WhatsApp • Google Maps',
      details:
        timeline.length > 0
          ? `Day 1 (${timeline[0].channel}) → Day ${timeline.length} (${
              timeline[timeline.length - 1].channel
            })`
          : '5-day action timeline & copy-paste social creatives.',
      isActive: activeTab === 'campaign',
      onClick: () => {
        setSelectedAspect('campaign');
        onSelectTab('campaign');
      },
    },
    {
      id: 'studio',
      shortLabel: 'Captions',
      title: 'Captions & Promo Studio',
      icon: Wand2,
      pastel: 'bg-[#E0F2FE]',
      badge: 'Hands-On',
      summary: 'Generate & edit IG, WhatsApp & GMB copy',
      details:
        'Pick platform, tone & promo code to generate editable captions in 1 click.',
      isActive: selectedAspect === 'studio' && activeTab === 'campaign',
      onClick: () => {
        setSelectedAspect('studio');
        onSelectTab('campaign');
        setTimeout(() => onFocusSection('social-promo-studio'), 120);
      },
    },
    {
      id: 'analytics',
      shortLabel: 'Metrics',
      title: 'Analytics & AI Advisor',
      icon: BarChart3,
      pastel: 'bg-[#F3E8FF]',
      badge: simulateDropoff ? 'Week 2 Drop-off' : 'Week 1 Forecast',
      summary: `Reach: ${activeScenario?.kpis?.estimatedReach?.value || '8,450'} • ROI: ${
        activeScenario?.kpis?.projectedROI?.value || '3.2x'
      }`,
      details: `${insights.length} AI optimization fixes active (${
        activeScenario?.kpis?.couponRedemptions?.value || '4.8%'
      } coupon redemptions).`,
      isActive: activeTab === 'analytics',
      onClick: () => {
        setSelectedAspect('analytics');
        onSelectTab('analytics');
      },
    },
    {
      id: 'styles',
      shortLabel: 'Styles',
      title: 'Styles & Bill Studio',
      icon: Palette,
      pastel: 'bg-[#F3E8FF]',
      badge: themeMode === 'dark' ? `Dark (${darkAmbientColor})` : 'Light',
      summary: 'Themes, Text Styles & Custom Bills',
      details:
        'Switch Light/Dark mode, pick typography & card styles, and generate custom customer bills.',
      isActive: activeTab === 'styles',
      onClick: () => {
        setSelectedAspect('styles');
        onSelectTab('styles');
      },
    },
    {
      id: 'notifications',
      shortLabel: 'Alerts',
      title: 'Notification Center',
      icon: Bell,
      pastel: 'bg-[#E0F2FE]',
      badge: unreadNotifications > 0 ? `${unreadNotifications} New` : 'All Read',
      summary: 'Tasks, milestones & key metrics',
      details:
        'View completed marketing tasks, milestone wins, and important campaign figures.',
      isActive: isNotifOpen,
      badgeCount: unreadNotifications,
      onClick: () => {
        setSelectedAspect('notifications');
        onOpenNotifications();
      },
    },
    {
      id: 'chatbot',
      shortLabel: 'Help',
      title: 'AI Help Assistant',
      icon: MessageCircleQuestion,
      pastel: 'bg-[#E0F2FE]',
      badge: isChatOpen ? 'Open' : '24/7 Help',
      summary: 'Ask about budgets, promos & ROI',
      details:
        'Instant AI answers tailored to your active business profile and campaign metrics.',
      isActive: isChatOpen,
      alwaysGlow: true,
      onClick: () => {
        setSelectedAspect('chatbot');
        onOpenChat();
      },
    },
  ];

  return (
    <div
      id="left-aspect-rail"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="sticky top-20 z-30 shrink-0 self-start"
    >
      {/* Always-Left Vertical Short-Logo Widget Queue */}
      <nav
        aria-label="Website Aspects Queue"
        className="flex w-[60px] flex-col items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white/85 p-1.5 shadow-sm backdrop-blur-md sm:w-[74px] sm:p-2"
      >
        {/* Expand/Pin Trigger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPinned((prev) => !prev)}
          title={isPinned ? 'Collapse Aspect Details' : 'Expand All Website Aspects'}
          aria-label={isPinned ? 'Collapse Aspect Details' : 'Expand All Website Aspects'}
          className={`relative mb-1 flex w-full flex-col items-center justify-center rounded-xl border py-1.5 text-[10px] font-bold transition-all ${
            isPinned
              ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_18px_rgba(125,211,252,0.7)]'
              : 'border-[#E2E8F0] bg-[#E0F2FE]/80 text-[#121316] hover:bg-[#121316] hover:text-white'
          }`}
        >
          {isExpanded ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
          <span className="mt-0.5 text-[9px] uppercase tracking-wider">
            {isPinned ? 'Pinned' : 'Menu'}
          </span>
        </motion.button>

        {aspects.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={item.onClick}
              title={`${item.title} — ${item.summary}`}
              className="group relative flex w-full flex-col items-center justify-center rounded-xl"
            >
              {(item.isActive || item.alwaysGlow) && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0.45, scale: 0.96 }}
                  animate={{
                    opacity: item.isActive ? [0.7, 1, 0.7] : [0.35, 0.75, 0.35],
                    scale: 1,
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#BAE6FD] via-[#7DD3FC] to-[#C7D2FE] blur-md"
                />
              )}
              <div
                className={`relative z-10 flex w-full flex-col items-center justify-center rounded-xl border px-1 py-2 transition-all ${
                  item.isActive
                    ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_18px_rgba(125,211,252,0.75)]'
                    : `border-[#E2E8F0]/70 ${item.pastel}/75 text-[#121316] hover:border-[#7DD3FC]/60`
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    item.isActive ? 'text-[#BAE6FD]' : 'text-[#121316]'
                  }`}
                />
                {item.badgeCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-sky-500 px-1 text-[9px] font-extrabold text-white shadow-[0_0_8px_rgba(14,165,233,0.85)]">
                    {item.badgeCount}
                  </span>
                )}
                <span className="mt-1 text-[9px] font-bold leading-none tracking-tight">
                  {item.shortLabel}
                </span>
              </div>
            </motion.button>
          );
        })}

        {/* Quick Light / Dark Mode Switch at Bottom of Rail */}
        {onToggleThemeMode && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleThemeMode}
            title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`mt-1 flex w-full flex-col items-center justify-center rounded-xl border py-2 text-[9px] font-bold transition-all ${
              themeMode === 'dark'
                ? darkAmbientColor === 'green'
                  ? 'border-[#34D399]/80 bg-[#121316] text-[#6EE7B7] shadow-[0_0_16px_rgba(52,211,153,0.6)]'
                  : 'border-[#38BDF8]/80 bg-[#121316] text-[#BAE6FD] shadow-[0_0_16px_rgba(56,189,248,0.6)]'
                : 'border-[#E2E8F0] bg-[#FEFCE8]/90 text-[#121316] hover:bg-[#121316] hover:text-white'
            }`}
          >
            {themeMode === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
            <span className="mt-0.5 uppercase tracking-tight">
              {themeMode === 'dark' ? 'Light' : 'Dark'}
            </span>
          </motion.button>
        )}
      </nav>

      {/* Expanded Detailed Information Drawer */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: -14, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[68px] top-0 w-[calc(100vw-88px)] max-w-[330px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAF9F6]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:left-[84px]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#121316]">
                  MarketMate Aspects
                </p>
                <p className="text-[11px] text-slate-600">
                  Click any item to inspect or jump directly
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPinned((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold transition ${
                  isPinned
                    ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_12px_rgba(125,211,252,0.6)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316] hover:bg-[#E0F2FE]'
                }`}
              >
                <Pin className="h-3 w-3" />
                <span>{isPinned ? 'Pinned' : 'Pin'}</span>
              </button>
            </div>

            <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
              {aspects.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={item.onClick}
                    className={`flex w-full items-start gap-3 rounded-xl border p-2.5 text-left transition-all ${
                      item.isActive
                        ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_22px_rgba(125,211,252,0.65)]'
                        : `border-[#E2E8F0] ${item.pastel}/75 text-[#121316] hover:border-[#BAE6FD]/70 hover:bg-white`
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        item.isActive
                          ? 'border-[#BAE6FD]/40 bg-white/10 text-[#BAE6FD]'
                          : 'border-[#E2E8F0] bg-white text-[#121316]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate text-xs font-bold">{item.title}</span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                            item.isActive
                              ? 'bg-white/15 text-[#F3E8FF]'
                              : 'bg-white/85 text-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 truncate text-[11px] font-semibold ${
                          item.isActive ? 'text-[#ECFDF5]' : 'text-slate-800'
                        }`}
                      >
                        {item.summary}
                      </p>
                      <p
                        className={`mt-0.5 line-clamp-2 text-[10px] leading-relaxed ${
                          item.isActive ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {item.details}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {onLogout && (
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2.5">
                {onReplayTour ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPinned(false);
                      setIsHovered(false);
                      onReplayTour();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#E0F2FE]/80 px-2.5 py-1 text-[11px] font-bold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                  >
                    <Compass className="h-3 w-3" />
                    <span>Replay Tour</span>
                  </button>
                ) : (
                  <span className="truncate text-[11px] font-medium text-slate-600">
                    {session?.email || 'demo@marketmate.ai'}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-bold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
