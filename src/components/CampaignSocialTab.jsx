import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  CalendarDays,
  Instagram,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  TrendingUp,
  Megaphone,
  Trophy,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import SocialPromoStudio from './SocialPromoStudio';

const TIMELINE_PASTELS = [
  'bg-[#F3E8FF]/70',
  'bg-[#ECFDF5]/75',
  'bg-[#FFF1F2]/75',
  'bg-[#FEFCE8]/80',
  'bg-[#E0F2FE]/70',
];

function enrichTimelineItem(item, idx, allItems) {
  const defaultRates = [76, 62, 88, 71, 79];
  const successRate =
    typeof item.successRate === 'number'
      ? Math.max(10, Math.min(100, item.successRate))
      : defaultRates[idx % defaultRates.length];

  const explicitWinner = allItems.some((entry) => entry.isHighestResponse);
  const highestIdx = allItems.reduce(
    (bestIdx, curr, i, arr) =>
      (curr.successRate ?? defaultRates[i % defaultRates.length]) >
      (arr[bestIdx].successRate ?? defaultRates[bestIdx % defaultRates.length])
        ? i
        : bestIdx,
    0
  );

  const isHighestResponse = explicitWinner
    ? Boolean(item.isHighestResponse)
    : idx === highestIdx;

  return {
    ...item,
    successRate,
    isHighestResponse,
    whatWorked:
      item.whatWorked ||
      `Strong local relevance on ${item.channel} helped turn views into direct inquiries.`,
    whatDidntWork:
      item.whatDidntWork ||
      'Afternoon posts saw slower responses compared to morning and evening peak hours.',
    whatToImprove:
      item.whatToImprove ||
      'Pin a clearer 1-tap offer code and mention your exact neighborhood landmark.',
  };
}

export default function CampaignSocialTab({
  campaignTimeline = [],
  socialCopy = {},
  activeProfile,
  promotionalOffers = [],
  engineMode,
  onNotify,
}) {
  const [copiedKey, setCopiedKey] = useState(null);
  const timelineRef = useRef(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useSpring(timelineProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const handleCopyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const enrichedTimeline = campaignTimeline.map((item, idx, arr) =>
    enrichTimelineItem(item, idx, arr)
  );
  const topCampaign =
    enrichedTimeline.find((item) => item.isHighestResponse) || enrichedTimeline[0];
  const avgSuccessRate =
    enrichedTimeline.length > 0
      ? Math.round(
          enrichedTimeline.reduce((acc, item) => acc + item.successRate, 0) /
            enrichedTimeline.length
        )
      : 0;

  const reel = socialCopy.instagramReel || {};
  const whatsapp = socialCopy.whatsappBroadcast || {};
  const gmb = socialCopy.googleMyBusiness || {};

  const reelFullText = [
    reel.hook ? `Hook: ${reel.hook}` : '',
    reel.caption || '',
    reel.hashtags || '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const whatsappFullText = whatsapp.message || '';

  const gmbFullText = [
    gmb.updateText || '',
    gmb.callToAction ? `CTA Button: ${gmb.callToAction}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <div className="space-y-8">
      {/* Highest Response Campaign Spotlight */}
      {topCampaign && (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#BAE6FD]/85 bg-[#121316] p-5 text-white shadow-[0_0_26px_rgba(125,211,252,0.55)]"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD]/60 bg-[#E0F2FE]/15 px-3 py-0.5 text-[11px] font-bold text-[#BAE6FD]">
                  <Trophy className="h-3.5 w-3.5 text-[#FEFCE8]" />
                  Highest Response Campaign
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  {topCampaign.day} • {topCampaign.channel}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-white sm:text-lg">
                {topCampaign.expectedOutcome}
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                <span className="font-bold text-[#A7F3D0]">Why it won: </span>
                {topCampaign.whatWorked}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="rounded-xl border border-[#BAE6FD]/40 bg-white/10 px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                  Success Rate
                </p>
                <p className="text-xl font-extrabold text-white">
                  {topCampaign.successRate}%
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  5-Day Avg
                </p>
                <p className="text-xl font-extrabold text-[#A7F3D0]">
                  {avgSuccessRate}%
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Section 1: 5-Day Micro-Campaign Timeline with Per-Campaign Reviews & Scroll-Drawn Line */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#E0F2FE] text-[#121316]">
              <CalendarDays className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#121316]">
                5-Day Micro-Campaign Breakdown
              </h3>
              <p className="text-xs text-slate-600">
                Success rate, what worked, what didn&apos;t, and exact next improvements per campaign
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-[#FEFCE8]/90 px-3 py-1 text-xs font-semibold text-[#121316]">
            {enrichedTimeline.length} Campaigns Tracked
          </span>
        </div>

        <div ref={timelineRef} className="relative space-y-4 pl-8 sm:pl-10">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-3.5 top-5 w-[2px] rounded-full bg-[#E2E8F0] sm:left-4"
          />
          {/* Scroll-drawn dark foreground line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-5 left-3.5 top-5 w-[2px] origin-top rounded-full bg-[#121316] sm:left-4"
          />

          {enrichedTimeline.map((item, idx) => {
            const pastelBg = TIMELINE_PASTELS[idx % TIMELINE_PASTELS.length];

            return (
              <motion.div
                key={`${item.day}-${idx}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className={`relative space-y-3 rounded-2xl border p-4 backdrop-blur-md transition-shadow hover:shadow-md ${
                  item.isHighestResponse
                    ? 'border-[#BAE6FD] bg-[#E0F2FE]/85 shadow-[0_0_22px_rgba(125,211,252,0.55)]'
                    : `border-[#E2E8F0] ${pastelBg} shadow-sm`
                }`}
              >
                {/* Timeline node dot */}
                <div
                  className={`absolute -left-[1.52rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[1.95rem] ${
                    item.isHighestResponse
                      ? 'border-[#121316] bg-[#7DD3FC]'
                      : 'border-[#121316] bg-[#FAF9F6]'
                  }`}
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-[#121316]" />
                </div>

                {/* Top Row: Day, Channel, Action & Success Rate Bar */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1.5 sm:max-w-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#121316] px-2.5 py-0.5 text-xs font-bold text-white">
                        {item.day}
                      </span>
                      <span className="rounded-full border border-[#E2E8F0] bg-white/85 px-2.5 py-0.5 text-xs font-semibold text-[#121316]">
                        {item.channel}
                      </span>
                      {item.isHighestResponse && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#121316] px-2.5 py-0.5 text-[11px] font-bold text-[#BAE6FD]">
                          <Trophy className="h-3 w-3 text-[#FEFCE8]" />
                          Highest Response
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold leading-relaxed text-[#121316]">
                      {item.actionItem}
                    </p>
                  </div>

                  {/* Per-Campaign Success Rate Box */}
                  <div className="shrink-0 rounded-xl border border-[#E2E8F0] bg-white/90 px-3.5 py-2.5 sm:w-[215px]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-600">Success Rate</span>
                      <span className="text-sm font-extrabold text-[#121316]">
                        {item.successRate}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.successRate}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.7,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`h-full rounded-full ${
                          item.isHighestResponse ? 'bg-[#121316]' : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <TrendingUp className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.expectedOutcome}</span>
                    </p>
                  </div>
                </div>

                {/* Bottom Row: What Worked / What Didn't / What to Improve */}
                <div className="grid grid-cols-1 gap-2.5 border-t border-[#E2E8F0]/80 pt-3 md:grid-cols-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#ECFDF5]/90 p-2.5">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      What Worked
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#121316]">
                      {item.whatWorked}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF1F2]/90 p-2.5">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-700">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      What Didn&apos;t
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#121316]">
                      {item.whatDidntWork}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#E0F2FE]/90 p-2.5">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-800">
                      <Sparkles className="h-3 w-3 shrink-0" />
                      To Improve
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#121316]">
                      {item.whatToImprove}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Section 2: Hands-On Social Media Captions & Promotional Content Studio */}
      <SocialPromoStudio
        activeProfile={activeProfile}
        promotionalOffers={promotionalOffers}
        engineMode={engineMode}
        onNotify={onNotify}
      />

      {/* Section 3: Ready-to-Post Content Generator */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFF1F2] text-[#121316]">
              <Megaphone className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#121316]">
                Ready-to-Post Content Generator
              </h3>
              <p className="text-xs text-slate-600">
                Copy-paste local creatives optimized for Instagram, WhatsApp & Google Maps
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Card 1: Instagram Reel - Peach Blush */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFF1F2]/75 p-5 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#121316] text-[#FFF1F2]">
                  <Instagram className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-bold text-[#121316]">
                  {reel.title || 'Instagram Reel Hook & Caption'}
                </h4>
              </div>

              {reel.hook && (
                <div className="mb-3 rounded-xl border border-[#E2E8F0] bg-white/80 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Opening Reel Hook (0–3s)
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#121316]">{reel.hook}</p>
                </div>
              )}

              <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700">
                {reel.caption}
              </p>

              {reel.hashtags && (
                <p className="mt-3 text-xs font-semibold text-[#121316]">{reel.hashtags}</p>
              )}
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCopyText('instagram', reelFullText)}
              className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                copiedKey === 'instagram'
                  ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_16px_rgba(125,211,252,0.6)]'
                  : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:bg-[#121316] hover:text-white'
              }`}
            >
              {copiedKey === 'instagram' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Text</span>
                </>
              )}
            </motion.button>
          </motion.article>

          {/* Card 2: WhatsApp Broadcast - Mint Cream */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/80 p-5 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#121316] text-[#ECFDF5]">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-bold text-[#121316]">
                  {whatsapp.title || 'WhatsApp Broadcast Message'}
                </h4>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white/75 p-3.5">
                <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700">
                  {whatsapp.message}
                </p>
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCopyText('whatsapp', whatsappFullText)}
              className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                copiedKey === 'whatsapp'
                  ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_16px_rgba(125,211,252,0.6)]'
                  : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:bg-[#121316] hover:text-white'
              }`}
            >
              {copiedKey === 'whatsapp' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Text</span>
                </>
              )}
            </motion.button>
          </motion.article>

          {/* Card 3: Google My Business Update - Lavender */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F3E8FF]/75 p-5 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#121316] text-[#F3E8FF]">
                  <MapPin className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-bold text-[#121316]">
                  {gmb.title || 'Google My Business Update'}
                </h4>
              </div>

              <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700">
                {gmb.updateText}
              </p>

              {gmb.callToAction && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  <span>Suggested CTA:</span>
                  <span className="font-bold text-[#121316]">{gmb.callToAction}</span>
                </div>
              )}
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCopyText('gmb', gmbFullText)}
              className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                copiedKey === 'gmb'
                  ? 'border-[#BAE6FD]/80 bg-[#121316] text-white shadow-[0_0_16px_rgba(125,211,252,0.6)]'
                  : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:bg-[#121316] hover:text-white'
              }`}
            >
              {copiedKey === 'gmb' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#BAE6FD]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Text</span>
                </>
              )}
            </motion.button>
          </motion.article>
        </div>
      </motion.section>
    </div>
  );
}
