import { motion } from 'framer-motion';
import {
  IndianRupee,
  TrendingUp,
  Wallet,
  PiggyBank,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

function parseRoiMultiplier(roiValue, simulateDropoff) {
  if (typeof roiValue === 'string') {
    const parsed = parseFloat(roiValue.replace(/[^0-9.]/g, ''));
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return simulateDropoff ? 1.3 : 3.2;
}

export default function ReturnsProfitDashboard({
  activeProfile,
  marketingPlan,
  simulateDropoff,
}) {
  const budget = Math.max(500, Number(activeProfile?.budget) || 5000);
  const activeScenario = simulateDropoff
    ? marketingPlan?.analytics?.week2Dropoff
    : marketingPlan?.analytics?.baseline;

  const roiMultiplier = parseRoiMultiplier(
    activeScenario?.kpis?.projectedROI?.value,
    simulateDropoff
  );
  const expectedRevenue = Math.round(budget * roiMultiplier);
  const netProfit = expectedRevenue - budget;
  const profitPct = Math.round((netProfit / budget) * 100);

  const spendSharePct = Math.max(
    10,
    Math.min(90, Math.round((budget / expectedRevenue) * 100))
  );
  const profitSharePct = Math.max(0, 100 - spendSharePct);

  const offers = marketingPlan?.promotionalOffers || [];
  const primaryCode = offers[0]?.promoCode || 'PROMO20';
  const secondaryCode = offers[1]?.promoCode || 'FLASH50';

  const strategiesUsed = [
    {
      name: `WhatsApp Flash Offers (${primaryCode})`,
      channel: 'WhatsApp Broadcast',
      spend: Math.round(budget * 0.3),
      revenue: Math.round(expectedRevenue * (simulateDropoff ? 0.48 : 0.4)),
      share: simulateDropoff ? '48%' : '40%',
      pastel: 'bg-[#ECFDF5]/85',
    },
    {
      name: 'Local Geo-Targeted Reels (5 km)',
      channel: 'Instagram Reels & Stories',
      spend: Math.round(budget * 0.4),
      revenue: Math.round(expectedRevenue * (simulateDropoff ? 0.2 : 0.32)),
      share: simulateDropoff ? '20%' : '32%',
      pastel: 'bg-[#FFF1F2]/85',
    },
    {
      name: `Maps + In-Store QR (${secondaryCode})`,
      channel: 'Google Maps & Counter QR',
      spend: Math.round(budget * 0.3),
      revenue:
        expectedRevenue -
        Math.round(expectedRevenue * (simulateDropoff ? 0.48 : 0.4)) -
        Math.round(expectedRevenue * (simulateDropoff ? 0.2 : 0.32)),
      share: simulateDropoff ? '32%' : '28%',
      pastel: 'bg-[#E0F2FE]/85',
    },
  ];

  const summaryCards = [
    {
      label: 'Marketing Spend',
      value: `₹${budget.toLocaleString('en-IN')}`,
      subtext: 'Your monthly ad budget',
      icon: Wallet,
      pastel: 'bg-[#FEFCE8]/85',
      dark: false,
    },
    {
      label: 'Expected Revenue',
      value: `₹${expectedRevenue.toLocaleString('en-IN')}`,
      subtext: 'Estimated total sales',
      icon: IndianRupee,
      pastel: 'bg-[#E0F2FE]/85',
      dark: false,
    },
    {
      label: 'Estimated Profit',
      value: `${netProfit >= 0 ? '+' : '-'}₹${Math.abs(netProfit).toLocaleString('en-IN')}`,
      subtext: 'Revenue minus ad spend',
      icon: PiggyBank,
      pastel: 'bg-[#ECFDF5]/90',
      dark: true,
    },
    {
      label: 'Return on Spend',
      value: `${roiMultiplier.toFixed(1)}x`,
      subtext: `${profitPct >= 0 ? '+' : ''}${profitPct}% profit gain`,
      icon: TrendingUp,
      pastel: 'bg-[#F3E8FF]/80',
      dark: false,
    },
  ];

  return (
    <motion.section
      id="returns-profit-dashboard"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-[#E2E8F0] bg-white/80 p-5 shadow-sm backdrop-blur-md"
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold tracking-tight text-[#121316]">
            Returns, Profits & Expected Revenue
          </h3>
          <p className="text-xs text-slate-600">
            Simplified financial overview showing your expected sales, profit, and the strategies driving them
          </p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
            simulateDropoff
              ? 'border-rose-200 bg-[#FFF1F2] text-rose-800'
              : 'border-[#BAE6FD] bg-[#E0F2FE] text-[#121316]'
          }`}
        >
          {simulateDropoff ? 'Week 2 Drop-off View' : 'Healthy Monthly Forecast'}
        </span>
      </div>

      {/* 4 Simplified Financial Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl border p-4 transition-shadow ${
                card.dark
                  ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_22px_rgba(125,211,252,0.55)]'
                  : `border-[#E2E8F0] ${card.pastel} text-[#121316] hover:shadow-sm`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    card.dark ? 'text-[#BAE6FD]' : 'text-slate-700'
                  }`}
                >
                  {card.label}
                </span>
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                    card.dark
                      ? 'border-white/15 bg-white/10 text-[#A7F3D0]'
                      : 'border-[#E2E8F0] bg-white/85 text-[#121316]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
              </div>
              <p className="mt-2 text-2xl font-extrabold tracking-tight">
                {card.value}
              </p>
              <p
                className={`mt-1 text-[11px] font-medium ${
                  card.dark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {card.subtext}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Visual Spend vs Profit Bar */}
      <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[#121316]">
            Revenue Breakdown: ₹{budget.toLocaleString('en-IN')} Spend +{' '}
            <span className="text-emerald-700">
              ₹{Math.max(0, netProfit).toLocaleString('en-IN')} Profit
            </span>
          </span>
          <span className="font-extrabold text-[#121316]">
            Total: ₹{expectedRevenue.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="flex h-3.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-white">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${spendSharePct}%` }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-[#121316]"
            title={`Ad Spend: ₹${budget.toLocaleString('en-IN')}`}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${profitSharePct}%` }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-[#7DD3FC] to-[#34D399]"
            title={`Net Profit: ₹${netProfit.toLocaleString('en-IN')}`}
          />
        </div>
        <div className="mt-2 flex items-center gap-4 text-[11px] font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#121316]" />
            Marketing Spend ({spendSharePct}%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Net Profit ({profitSharePct}%)
          </span>
        </div>
      </div>

      {/* Strategies Used & Revenue Share */}
      <div className="mt-4">
        <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#121316]">
          <Layers className="h-3.5 w-3.5" />
          Strategies Used to Generate This Revenue
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {strategiesUsed.map((strat) => (
            <div
              key={strat.name}
              className={`flex flex-col justify-between rounded-xl border border-[#E2E8F0] ${strat.pastel} p-3.5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E2E8F0] bg-white/85 px-2 py-0.5 text-[10px] font-bold text-[#121316]">
                    {strat.channel}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-emerald-800">
                    <ArrowUpRight className="h-3 w-3" />
                    {strat.share} of sales
                  </span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#121316]">{strat.name}</p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0]/80 pt-2 text-[11px]">
                <span className="text-slate-600">
                  Spend: <strong className="text-[#121316]">₹{strat.spend.toLocaleString('en-IN')}</strong>
                </span>
                <span className="text-emerald-800">
                  Est. Rev: <strong>₹{strat.revenue.toLocaleString('en-IN')}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
