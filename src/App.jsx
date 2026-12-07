import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Users,
  CalendarDays,
  BarChart3,
  MapPin,
  IndianRupee,
  Tag,
  Sparkles,
  Wifi,
  WifiOff,
  Bell,
  Palette,
  Sun,
  Moon,
} from 'lucide-react';
import Navbar from './components/Navbar';
import LoginPage from './components/LoginPage';
import LeftAspectRail from './components/LeftAspectRail';
import BusinessProfileSidebar from './components/BusinessProfileSidebar';
import AudienceOffersTab from './components/AudienceOffersTab';
import CampaignSocialTab from './components/CampaignSocialTab';
import AnalyticsAdvisorTab from './components/AnalyticsAdvisorTab';
import ReturnsProfitDashboard from './components/ReturnsProfitDashboard';
import StyleAndBillStudio from './components/StyleAndBillStudio';
import ChatbotWidget from './components/ChatbotWidget';
import NotificationCenter from './components/NotificationCenter';
import GuidedTour from './components/GuidedTour';
import Toast from './components/Toast';
import {
  BUSINESS_CATEGORIES,
  DEMO_CAFE_PROFILE,
  fallbackData,
} from './data/fallbackData';
import { generateMarketingPlan, hasGeminiApiKey } from './services/geminiService';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'init-action-1',
    type: 'action',
    title: 'Action Needed: Launch Day 3 WhatsApp Broadcast',
    message:
      'Your highest-converting channel (88% success) is ready in Campaign Planner & Social Copy.',
    metricHighlight: 'Expected: 25–35 direct orders',
    time: 'Just now',
    read: false,
  },
  {
    id: 'init-1',
    type: 'milestone',
    title: 'Highest Response Campaign Identified',
    message:
      'Day 3 WhatsApp Broadcast leads your 5-day sprint with 88% expected success.',
    metricHighlight: 'Top Channel: WhatsApp • 88%',
    time: 'Just now',
    read: false,
  },
  {
    id: 'init-2',
    type: 'figure',
    title: 'Monthly ROI & Reach Forecast Ready',
    message:
      'Projected ₹16,000 est. revenue across 8,450 local views on a ₹5,000 budget.',
    metricHighlight: 'ROI: 3.2x • Health Score: 84/100',
    time: '2m ago',
    read: false,
  },
  {
    id: 'init-3',
    type: 'task',
    title: '3 Customer Personas & 2 Promo Codes Built',
    message:
      'PROBREW20 and CRUMB4TO6 offers are ready to copy in Audience & Offers.',
    metricHighlight: '5 Tasks Completed',
    time: '5m ago',
    read: true,
  },
];

const TABS = [
  { id: 'audience', label: 'Audience & Offers', icon: Users },
  { id: 'campaign', label: 'Campaign Planner & Social Copy', icon: CalendarDays },
  { id: 'analytics', label: 'Performance Analytics & AI Advisor', icon: BarChart3 },
  { id: 'styles', label: 'Styles & Bill Studio', icon: Palette },
];

export default function App() {
  const [session, setSession] = useState(null);

  const [formData, setFormData] = useState({
    businessName: '',
    category: BUSINESS_CATEGORIES[0],
    heroProduct: '',
    location: '',
    budget: '',
  });

  const [marketingPlan, setMarketingPlan] = useState(fallbackData);
  const [dataSource, setDataSource] = useState('fallback');
  const [activeTab, setActiveTab] = useState('audience');
  const [simulateDropoff, setSimulateDropoff] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [toast, setToast] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [dismissedActionIds, setDismissedActionIds] = useState([]);
  const [themeMode, setThemeMode] = useState('light');
  const [darkAmbientColor, setDarkAmbientColor] = useState('blue');
  const [textStyle, setTextStyle] = useState('editorial');
  const [visualStyle, setVisualStyle] = useState('pastel-glass');
  const [isTourOpen, setIsTourOpen] = useState(false);

  const apiKeyPresent = hasGeminiApiKey();

  // Scroll-linked progress bar & parallax pastel background orbs
  const { scrollYProgress } = useScroll();
  const topProgressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const lavenderOrbY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const mintOrbY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const peachOrbY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  const showToast = useCallback((nextToast) => {
    setToast({ id: Date.now(), ...nextToast });
  }, []);

  const pushNotification = useCallback((entry) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: 'Just now',
        read: false,
        ...entry,
      },
      ...prev,
    ]);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleLoginSuccess = ({ email, workspacePreset, engineMode }) => {
    setSession({ email, workspacePreset, engineMode });

    if (workspacePreset === 'demo-cafe') {
      setFormData({ ...DEMO_CAFE_PROFILE });
    } else {
      setFormData({
        businessName: '',
        category: BUSINESS_CATEGORIES[0],
        heroProduct: '',
        location: '',
        budget: '',
      });
    }

    setMarketingPlan(fallbackData);
    setDataSource('fallback');
    setValidationError('');
    pushNotification({
      type: 'task',
      title: 'Workspace Session Initialized',
      message: `Signed in as ${email} (${
        workspacePreset === 'demo-cafe' ? 'Brew & Crumb Preset' : 'Fresh Business Setup'
      }).`,
      metricHighlight: engineMode === 'demo' ? 'Demo Snapshot Mode' : 'Auto AI Mode',
    });
    showToast({
      type: 'success',
      title: 'Welcome to MarketMate AI',
      message:
        workspacePreset === 'demo-cafe'
          ? 'Signed in with Brew & Crumb Demo Café pre-loaded.'
          : 'Signed in with a fresh workspace ready for your business.',
    });

    try {
      const hasSeenTour = localStorage.getItem('marketmate_tour_completed');
      if (!hasSeenTour) {
        setTimeout(() => setIsTourOpen(true), 350);
      }
    } catch {
      setTimeout(() => setIsTourOpen(true), 350);
    }
  };

  const handleCloseTour = (markCompleted = true) => {
    setIsTourOpen(false);
    if (markCompleted) {
      try {
        localStorage.setItem('marketmate_tour_completed', 'true');
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  const handleLogout = () => {
    setSession(null);
    setToast(null);
    setIsChatOpen(false);
    setIsNotifOpen(false);
    setIsTourOpen(false);
  };

  const handleFocusSection = (elementId) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleFormChange = (updatedForm) => {
    setFormData(updatedForm);
    if (validationError) setValidationError('');
  };

  const handleLoadDemoCafe = () => {
    setFormData({ ...DEMO_CAFE_PROFILE });
    setValidationError('');
    pushNotification({
      type: 'task',
      title: 'Demo Café Profile Auto-Filled',
      message: 'Brew & Crumb details loaded into Business Profile.',
      metricHighlight: 'Budget: ₹5,000/mo',
    });
    showToast({
      type: 'info',
      title: 'Demo Café Loaded',
      message: 'Brew & Crumb details auto-filled. Click "Generate Marketing Plan" anytime.',
    });
  };

  const handleGeneratePlan = async () => {
    const trimmedName = formData.businessName.trim();
    const trimmedProduct = formData.heroProduct.trim();
    const trimmedLocation = formData.location.trim();
    const budgetValue = String(formData.budget).trim();

    if (!trimmedName || !trimmedProduct || !trimmedLocation || !budgetValue) {
      setValidationError(
        'Please complete all business fields or click "⚡ Load Demo Café" for instant fill.'
      );
      return;
    }

    setValidationError('');
    setIsGenerating(true);

    const cleanProfile = {
      businessName: trimmedName,
      category: formData.category,
      heroProduct: trimmedProduct,
      location: trimmedLocation,
      budget: budgetValue,
    };

    const result =
      session?.engineMode === 'demo'
        ? {
            data: {
              ...fallbackData,
              businessProfile: { ...fallbackData.businessProfile },
            },
            source: 'fallback',
            fallbackReason: 'demo-mode',
          }
        : await generateMarketingPlan(cleanProfile);

    setMarketingPlan(result.data);
    setDataSource(result.source);
    setIsGenerating(false);

    const kpis = result.data?.analytics?.baseline?.kpis;
    pushNotification({
      type: 'milestone',
      title: `Marketing Plan Ready for ${cleanProfile.businessName}`,
      message: `Generated ${result.data?.customerGroups?.length || 3} personas, ${
        result.data?.promotionalOffers?.length || 2
      } promo offers & 5-day campaign.`,
      metricHighlight: `Reach: ${kpis?.estimatedReach?.value || '8,450'} • ROI: ${
        kpis?.projectedROI?.value || '3.2x'
      }`,
    });

    if (result.source === 'gemini') {
      showToast({
        type: 'success',
        title: 'AI Marketing Plan Ready',
        message: `Generated tailored strategy for ${cleanProfile.businessName} using Gemini 2.5 Flash.`,
      });
    } else {
      const reasonMessage =
        result.fallbackReason === 'demo-mode'
          ? 'Demo Snapshot Mode selected — loaded Brew & Crumb offline plan.'
          : result.fallbackReason === 'timeout'
          ? 'Gemini took longer than 6s — loaded Brew & Crumb fallback data so your demo stays fast.'
          : result.fallbackReason === 'no-key'
          ? 'No VITE_GEMINI_API_KEY configured — loaded Brew & Crumb offline fallback plan.'
          : 'Gemini API unavailable — automatically switched to Brew & Crumb fallback data.';

      showToast({
        type: 'warning',
        title: 'Demo-Proof Fallback Active',
        message: reasonMessage,
      });
    }
  };

  const activeProfile = marketingPlan.businessProfile || DEMO_CAFE_PROFILE;
  const isLiveGemini = dataSource === 'gemini';
  const unreadCount = notifications.filter((n) => !n.read).length;

  const activeScenarioForTax = simulateDropoff
    ? marketingPlan?.analytics?.week2Dropoff
    : marketingPlan?.analytics?.baseline;
  const roiParsed = parseFloat(
    String(activeScenarioForTax?.kpis?.projectedROI?.value || '3.2').replace(
      /[^0-9.]/g,
      ''
    )
  );
  const expectedRevenueForTax = Math.round(
    (Number(formData.budget || activeProfile.budget) || 5000) *
      (Number.isFinite(roiParsed) && roiParsed > 0 ? roiParsed : 3.2)
  );

  const handleToggleDropoff = (nextValue) => {
    setSimulateDropoff(nextValue);
    const activeKpis = nextValue
      ? marketingPlan?.analytics?.week2Dropoff?.kpis
      : marketingPlan?.analytics?.baseline?.kpis;
    pushNotification({
      type: nextValue ? 'action' : 'figure',
      title: nextValue
        ? 'Action Alert: Week 2 Drop-off Detected'
        : 'Restored Week 1 Healthy Forecast',
      message: nextValue
        ? 'High social views detected, but store coupon redemptions dropped to 1.4%.'
        : 'Healthy balance between local reach and store walk-in redemptions.',
      metricHighlight: `Redemptions: ${
        activeKpis?.couponRedemptions?.value || (nextValue ? '1.4%' : '4.8%')
      } • ROI: ${activeKpis?.projectedROI?.value || (nextValue ? '1.3x' : '3.2x')}`,
    });
  };

  const handleQuickActionFromAlerts = (actionType) => {
    setIsNotifOpen(false);
    if (actionType === 'go-analytics') {
      setActiveTab('analytics');
    } else if (actionType === 'go-studio') {
      setActiveTab('campaign');
      setTimeout(() => handleFocusSection('social-promo-studio'), 140);
    } else if (actionType === 'go-audience') {
      setActiveTab('audience');
    }
  };

  const handleCompleteActionAlert = (alert) => {
    setDismissedActionIds((prev) => [...prev, alert.id]);
    pushNotification({
      type: 'task',
      title: `Completed: ${alert.title}`,
      message: 'Marked user action alert as completed.',
      metricHighlight: alert.urgency,
    });
  };

  const isDark = themeMode === 'dark';
  const isGreenAmbient = darkAmbientColor === 'green';

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 text-preset-${textStyle} visual-style-${visualStyle} ${
        isDark ? 'dark bg-[#090A0D] text-white' : 'bg-[#FAF9F6] text-[#121316]'
      }`}
    >
      {/* Fixed Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: topProgressScaleX }}
        className={`fixed left-0 right-0 top-0 z-50 h-[3px] origin-left ${
          isDark
            ? isGreenAmbient
              ? 'bg-[#34D399]'
              : 'bg-[#38BDF8]'
            : 'bg-[#121316]'
        }`}
      />

      {/* Parallax Ambient Pastel (Light) or Blue/Green (Dark) Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <motion.div
          style={{ y: lavenderOrbY }}
          className="absolute -left-24 -top-20 h-[440px] w-[440px]"
        >
          <div
            className={`animate-orb-slow h-full w-full rounded-full blur-3xl transition-colors duration-500 ${
              isDark
                ? isGreenAmbient
                  ? 'bg-[#10B981]/25 opacity-90'
                  : 'bg-[#0EA5E9]/25 opacity-90'
                : 'bg-[#F3E8FF] opacity-80'
            }`}
          />
        </motion.div>

        <motion.div
          style={{ y: mintOrbY }}
          className="absolute -right-24 top-28 h-[460px] w-[460px]"
        >
          <div
            className={`animate-orb-reverse h-full w-full rounded-full blur-3xl transition-colors duration-500 ${
              isDark
                ? isGreenAmbient
                  ? 'bg-[#34D399]/20 opacity-90'
                  : 'bg-[#38BDF8]/20 opacity-90'
                : 'bg-[#ECFDF5] opacity-85'
            }`}
          />
        </motion.div>

        <motion.div
          style={{ y: peachOrbY }}
          className="absolute bottom-[-120px] left-1/3 h-[380px] w-[380px]"
        >
          <div
            className={`animate-orb-slow h-full w-full rounded-full blur-3xl transition-colors duration-500 ${
              isDark
                ? isGreenAmbient
                  ? 'bg-[#059669]/20 opacity-85'
                  : 'bg-[#0284C7]/20 opacity-85'
                : 'bg-[#FFF1F2] opacity-70'
            }`}
          />
        </motion.div>
      </div>

      {/* Main Page Content */}
      <div className="relative z-10">
        {/* Header contains ONLY MarketMate AI */}
        <Navbar />

        {!session ? (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            themeMode={themeMode}
            onToggleThemeMode={() =>
              setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
            }
          />
        ) : (
          <main className="mx-auto max-w-[1440px] px-3 pb-24 pt-6 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3 sm:gap-5">
              {/* Far-Left Short-Logo Aspect Queue Rail (Always on left side, expands into detailed info) */}
              <LeftAspectRail
                activeTab={activeTab}
                onSelectTab={setActiveTab}
                activeProfile={activeProfile}
                marketingPlan={marketingPlan}
                simulateDropoff={simulateDropoff}
                session={session}
                onLogout={handleLogout}
                onFocusSection={handleFocusSection}
                isChatOpen={isChatOpen}
                onOpenChat={() => setIsChatOpen((prev) => !prev)}
                isNotifOpen={isNotifOpen}
                unreadNotifications={unreadCount}
                onOpenNotifications={() => setIsNotifOpen((prev) => !prev)}
                themeMode={themeMode}
                onToggleThemeMode={() =>
                  setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
                }
                darkAmbientColor={darkAmbientColor}
                onReplayTour={() => setIsTourOpen(true)}
              />

              {/* Main Workspace Columns (Profile + 3-Tab Center) */}
              <div className="flex min-w-0 flex-1 flex-col gap-5 lg:flex-row lg:items-start">
                {/* Left Configuration Sidebar */}
                <BusinessProfileSidebar
                  formData={formData}
                  onChange={handleFormChange}
                  onLoadDemo={handleLoadDemoCafe}
                  onSubmit={handleGeneratePlan}
                  isGenerating={isGenerating}
                  validationError={validationError}
                  sessionEmail={session.email}
                  engineMode={session.engineMode}
                  onEngineModeChange={(nextMode) =>
                    setSession((prev) => (prev ? { ...prev, engineMode: nextMode } : prev))
                  }
                  onLogout={handleLogout}
                  expectedRevenue={expectedRevenueForTax}
                  onOpenBillBuilder={() => {
                    setActiveTab('styles');
                    setTimeout(() => handleFocusSection('visual-styles-bill-studio'), 140);
                  }}
                  onNotify={pushNotification}
                />

                {/* Center Main 3-Tab Workspace */}
                <section className="min-w-0 flex-1 space-y-5">
                {/* Active Campaign Summary Strip (details separated from header) */}
                <motion.div
                  id="strategy-overview"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F3E8FF]/65 p-5 shadow-sm backdrop-blur-md"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#121316] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          <Sparkles className="h-3 w-3 text-[#F3E8FF]" />
                          Active Strategy
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#121316]">
                          <Tag className="h-3 w-3 text-slate-600" />
                          {activeProfile.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#121316]">
                          <MapPin className="h-3 w-3 text-slate-600" />
                          {activeProfile.location}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            isLiveGemini
                              ? 'border-[#A7F3D0]/60 bg-[#121316] text-white'
                              : 'border-[#E2E8F0] bg-[#FEFCE8]/90 text-[#121316]'
                          }`}
                        >
                          {isLiveGemini ? (
                            <>
                              <Wifi className="h-3 w-3 text-[#A7F3D0]" />
                              <span>Gemini 2.5 Flash Live</span>
                            </>
                          ) : (
                            <>
                              <WifiOff className="h-3 w-3 text-amber-600" />
                              <span>
                                {session.engineMode === 'demo'
                                  ? 'Demo Snapshot Mode'
                                  : apiKeyPresent
                                  ? 'Demo Snapshot Loaded'
                                  : 'Demo Fallback Ready'}
                              </span>
                            </>
                          )}
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold tracking-tight text-[#121316] sm:text-xl">
                        {activeProfile.businessName}{' '}
                        <span className="font-medium text-slate-400">—</span>{' '}
                        <span className="font-bold text-slate-800">
                          {activeProfile.heroProduct}
                        </span>
                      </h2>
                      {marketingPlan.strategyHeadline && (
                        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                          {marketingPlan.strategyHeadline}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
                        }
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                          isDark
                            ? isGreenAmbient
                              ? 'border-[#34D399]/70 bg-[#121316] text-[#6EE7B7] shadow-[0_0_16px_rgba(52,211,153,0.45)]'
                              : 'border-[#38BDF8]/70 bg-[#121316] text-[#BAE6FD] shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                            : 'border-[#E2E8F0] bg-white/90 text-[#121316] hover:bg-[#121316] hover:text-white'
                        }`}
                      >
                        {isDark ? (
                          <Sun className="h-3.5 w-3.5" />
                        ) : (
                          <Moon className="h-3.5 w-3.5" />
                        )}
                        <span>{isDark ? 'Light' : 'Dark'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsNotifOpen(true)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#BAE6FD]/85 bg-white/90 px-3.5 py-2.5 text-xs font-bold text-[#121316] shadow-[0_0_14px_rgba(125,211,252,0.45)] transition hover:bg-[#121316] hover:text-white"
                      >
                        <Bell className="h-4 w-4 text-sky-600" />
                        <span>Notifications</span>
                        {unreadCount > 0 && (
                          <span className="rounded-full bg-[#121316] px-2 py-0.5 text-[10px] font-extrabold text-[#BAE6FD]">
                            {unreadCount}
                          </span>
                        )}
                      </button>

                      <div className="rounded-xl border border-[#E2E8F0] bg-[#ECFDF5]/90 px-4 py-2.5 text-left backdrop-blur-md sm:text-right">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Monthly Budget
                        </p>
                        <p className="mt-0.5 flex items-center text-lg font-extrabold text-[#121316] sm:justify-end">
                          <IndianRupee className="h-4 w-4" />
                          {Number(activeProfile.budget || 5000).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Simplified Returns, Profits & Strategies Dashboard */}
                <ReturnsProfitDashboard
                  activeProfile={activeProfile}
                  marketingPlan={marketingPlan}
                  simulateDropoff={simulateDropoff}
                />

                {/* 4-Tab Navigation Bar with Glowing Ambient Light Around Active Edges */}
                <div
                  id="workspace-tabs-bar"
                  role="tablist"
                  aria-label="Marketing Workspace Sections"
                  className="flex flex-wrap gap-2 rounded-2xl border border-[#E2E8F0] bg-white/75 p-2 shadow-sm backdrop-blur-md md:flex-nowrap"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <motion.button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex min-w-0 flex-1 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors duration-200 xl:text-[13px] ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-700 hover:bg-[#F3E8FF]/60 hover:text-[#121316]'
                        }`}
                      >
                        {isActive && (
                          <>
                            {/* Ambient Sky-Blue (or Dark Emerald Green) Edge Glow */}
                            <motion.span
                              layoutId="activeTabAmbientGlow"
                              aria-hidden="true"
                              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                              className={`pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r opacity-95 blur-md ${
                                isDark && isGreenAmbient
                                  ? 'from-[#34D399] via-[#10B981] to-[#A7F3D0]'
                                  : 'from-[#BAE6FD] via-[#7DD3FC] to-[#E0F2FE]'
                              }`}
                            />
                            {/* Obsidian Active Surface */}
                            <motion.span
                              layoutId="activeTabPill"
                              aria-hidden="true"
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className={`absolute inset-0 rounded-xl border bg-[#121316] ${
                                isDark && isGreenAmbient
                                  ? 'border-[#34D399]/85 shadow-[0_0_24px_rgba(52,211,153,0.75)]'
                                  : 'border-[#BAE6FD]/85 shadow-[0_0_24px_rgba(125,211,252,0.75)]'
                              }`}
                            />
                          </>
                        )}
                        <span className="relative z-10 flex min-w-0 items-center gap-1.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-[#ECFDF5]' : 'text-slate-500'
                            }`}
                          />
                          <span className="truncate">{tab.label}</span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Active Tab Panel */}
                <div role="tabpanel">
                  {activeTab === 'audience' && (
                    <AudienceOffersTab
                      customerGroups={marketingPlan.customerGroups}
                      promotionalOffers={marketingPlan.promotionalOffers}
                      onNotify={pushNotification}
                    />
                  )}
                  {activeTab === 'campaign' && (
                    <CampaignSocialTab
                      campaignTimeline={marketingPlan.campaignTimeline}
                      socialCopy={marketingPlan.socialCopy}
                      activeProfile={activeProfile}
                      promotionalOffers={marketingPlan.promotionalOffers}
                      engineMode={session.engineMode}
                      onNotify={pushNotification}
                    />
                  )}
                  {activeTab === 'analytics' && (
                    <AnalyticsAdvisorTab
                      analytics={marketingPlan.analytics}
                      simulateDropoff={simulateDropoff}
                      onToggleDropoff={handleToggleDropoff}
                    />
                  )}
                  {activeTab === 'styles' && (
                    <StyleAndBillStudio
                      themeMode={themeMode}
                      onThemeModeChange={setThemeMode}
                      darkAmbientColor={darkAmbientColor}
                      onDarkAmbientColorChange={setDarkAmbientColor}
                      textStyle={textStyle}
                      onTextStyleChange={setTextStyle}
                      visualStyle={visualStyle}
                      onVisualStyleChange={setVisualStyle}
                      activeProfile={activeProfile}
                      promotionalOffers={marketingPlan.promotionalOffers}
                      onNotify={pushNotification}
                    />
                  )}
                </div>
              </section>
              </div>
            </div>
          </main>
        )}
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
      {session && (
        <>
          <NotificationCenter
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
            notifications={notifications}
            onMarkRead={(id) =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            onClearAll={() => setNotifications([])}
            activeProfile={activeProfile}
            marketingPlan={marketingPlan}
            simulateDropoff={simulateDropoff}
            onQuickAction={handleQuickActionFromAlerts}
            onCompleteActionAlert={handleCompleteActionAlert}
            dismissedActionIds={dismissedActionIds}
          />
          <ChatbotWidget
            isOpen={isChatOpen}
            onToggle={() => setIsChatOpen((prev) => !prev)}
            activeProfile={activeProfile}
            marketingPlan={marketingPlan}
            simulateDropoff={simulateDropoff}
            engineMode={session.engineMode}
          />
          <GuidedTour
            isOpen={isTourOpen}
            onSelectTab={setActiveTab}
            onSkip={() => {
              handleCloseTour(true);
              showToast({
                type: 'info',
                title: 'Tour Skipped',
                message: 'You can replay the guided tour anytime from Menu → Replay Tour.',
              });
            }}
            onComplete={() => {
              handleCloseTour(true);
              pushNotification({
                type: 'task',
                title: 'Completed MarketMate AI Guided Tour',
                message: 'Explored all key sections of your marketing command center.',
                metricHighlight: '6/6 Steps Done',
              });
              showToast({
                type: 'success',
                title: 'Tour Complete!',
                message: 'You are all set to launch campaigns for your business.',
              });
            }}
          />
        </>
      )}
    </div>
  );
}
