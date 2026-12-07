import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wand2,
  Instagram,
  MessageCircle,
  MapPin,
  Share2,
  Copy,
  Check,
  Sparkles,
  Loader2,
  Hash,
  Scissors,
  SmilePlus,
} from 'lucide-react';
import { generateHandsOnPromoCopy } from '../services/promoGeneratorService';

const PLATFORMS = [
  { id: 'Instagram Reel / Post', label: 'Instagram', icon: Instagram },
  { id: 'WhatsApp Broadcast', label: 'WhatsApp', icon: MessageCircle },
  { id: 'Google My Business', label: 'Google Maps', icon: MapPin },
  { id: 'Facebook / Local Flyer', label: 'Facebook / Flyer', icon: Share2 },
];

const TONES = [
  'Friendly & Warm',
  'Urgent Flash Deal',
  'Trendy / Gen-Z',
  'Professional & Crisp',
];

export default function SocialPromoStudio({
  activeProfile,
  promotionalOffers = [],
  engineMode,
  onNotify,
}) {
  const [platform, setPlatform] = useState(PLATFORMS[0].id);
  const [tone, setTone] = useState(TONES[0]);
  const [selectedOfferIdx, setSelectedOfferIdx] = useState(0);
  const [customTopic, setCustomTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Live editable draft state
  const [draftHook, setDraftHook] = useState(
    `Made fresh for ${activeProfile?.location || 'locals'}: your favorite ${
      activeProfile?.heroProduct || 'signature treat'
    } is waiting at ${activeProfile?.businessName || 'our shop'}.`
  );
  const [draftBody, setDraftBody] = useState(
    `Drop by ${activeProfile?.businessName || 'us'} today and grab ${
      promotionalOffers[0]?.offerTitle || 'our special combo'
    }${
      promotionalOffers[0]?.promoCode
        ? ` using code ${promotionalOffers[0].promoCode}`
        : ''
    }! Bring a friend along before 6 PM.`
  );
  const [draftCta, setDraftCta] = useState(
    promotionalOffers[0]?.promoCode
      ? `Show code ${promotionalOffers[0].promoCode} at the counter!`
      : 'Tap Directions to visit us today!'
  );
  const [hashtags, setHashtags] = useState([
    '#SupportLocal',
    '#DailySpecial',
    '#FreshAndLocal',
    '#WeekendDeal',
  ]);
  const [activeHashtags, setActiveHashtags] = useState([
    '#SupportLocal',
    '#DailySpecial',
    '#FreshAndLocal',
    '#WeekendDeal',
  ]);
  const [copied, setCopied] = useState(false);

  const selectedOffer =
    selectedOfferIdx === -1 ? null : promotionalOffers[selectedOfferIdx] || null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    const { content } = await generateHandsOnPromoCopy({
      platform,
      tone,
      promoOffer: selectedOffer,
      customTopic,
      activeProfile,
      engineMode,
    });

    setDraftHook(content.hook);
    setDraftBody(content.body);
    setDraftCta(content.cta);
    setHashtags(content.hashtags);
    setActiveHashtags(content.hashtags);
    setIsGenerating(false);
    onNotify?.({
      type: 'task',
      title: `${platform} Copy Generated`,
      message: `Created fresh ${tone.toLowerCase()} promotional content${
        selectedOffer ? ` with code ${selectedOffer.promoCode}` : ''
      }.`,
      metricHighlight: `Platform: ${platform}`,
    });
  };

  const toggleHashtag = (tag) => {
    setActiveHashtags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleShorten = () => {
    const firstSentence = draftBody.split('\n')[0] || draftBody;
    setDraftBody(
      firstSentence.length > 140
        ? `${firstSentence.slice(0, 137).trim()}...`
        : firstSentence
    );
  };

  const handleAddEmoji = () => {
    if (!draftHook.startsWith('✨')) {
      setDraftHook(`✨ ${draftHook}`);
    }
    if (!draftCta.includes('👉')) {
      setDraftCta(`👉 ${draftCta}`);
    }
  };

  const fullPostText = [
    draftHook.trim(),
    draftBody.trim(),
    draftCta.trim(),
    platform !== 'WhatsApp Broadcast' && activeHashtags.length > 0
      ? activeHashtags.join(' ')
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const handleCopyFullPost = async () => {
    try {
      await navigator.clipboard.writeText(fullPostText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullPostText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.section
      id="social-promo-studio"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-[#E2E8F0] bg-[#E0F2FE]/55 p-5 shadow-sm backdrop-blur-md"
    >
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#121316] text-[#BAE6FD]">
            <Wand2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#121316]">
              Social Captions & Promotional Content Studio
            </h3>
            <p className="text-xs text-slate-600">
              Pick a platform, tone & promo deal — generate, edit hands-on, and copy in 1 click
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#BAE6FD] bg-white/85 px-3 py-1 text-[11px] font-bold text-[#121316]">
          Hands-On Generator
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Controls Column */}
        <div className="space-y-4 lg:col-span-5">
          {/* 1. Platform Selector */}
          <div>
            <p className="mb-2 text-xs font-bold text-[#121316]">1. Choose Platform</p>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map((p) => {
                const Icon = p.icon;
                const isSelected = platform === p.id;
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPlatform(p.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_16px_rgba(125,211,252,0.65)]'
                        : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:border-[#BAE6FD]'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[#BAE6FD]' : 'text-slate-600'
                      }`}
                    />
                    <span className="truncate">{p.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 2. Tone Selector */}
          <div>
            <p className="mb-2 text-xs font-bold text-[#121316]">2. Pick Writing Tone</p>
            <div className="flex flex-wrap gap-1.5">
              {TONES.map((t) => {
                const isSelected = tone === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                      isSelected
                        ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_12px_rgba(125,211,252,0.6)]'
                        : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:bg-[#F3E8FF]/80'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Promo Offer Hook */}
          <div>
            <p className="mb-2 text-xs font-bold text-[#121316]">
              3. Attach Promo Offer (Optional)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {promotionalOffers.map((offer, idx) => {
                const isSelected = selectedOfferIdx === idx;
                return (
                  <button
                    key={offer.promoCode}
                    type="button"
                    onClick={() => setSelectedOfferIdx(idx)}
                    className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                      isSelected
                        ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_12px_rgba(125,211,252,0.55)]'
                        : 'border-[#E2E8F0] bg-[#FEFCE8]/90 text-[#121316] hover:bg-white'
                    }`}
                  >
                    {offer.promoCode}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedOfferIdx(-1)}
                className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                  selectedOfferIdx === -1
                    ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_12px_rgba(125,211,252,0.55)]'
                    : 'border-[#E2E8F0] bg-white/85 text-slate-700 hover:bg-white'
                }`}
              >
                No Discount (Story)
              </button>
            </div>
          </div>

          {/* 4. Optional Custom Spotlight */}
          <div>
            <label
              htmlFor="studio-topic"
              className="mb-1.5 block text-xs font-bold text-[#121316]"
            >
              4. Custom Product / Occasion (Optional)
            </label>
            <input
              id="studio-topic"
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder={`e.g., Weekend offer on ${activeProfile?.heroProduct || 'specials'}`}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white/90 px-3 py-2 text-xs text-[#121316] placeholder-slate-400 focus:border-[#121316] focus:outline-none"
            />
          </div>

          {/* Generate Button */}
          <motion.button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#BAE6FD]/80 bg-[#121316] px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(125,211,252,0.6)] transition hover:bg-[#1b1d22] disabled:opacity-70"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-[#BAE6FD]" />
                <span>Generating Fresh Copy...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-[#BAE6FD]" />
                <span>Generate Promo & Caption</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Right Hands-On Live Editor Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white/90 p-4 shadow-sm lg:col-span-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[#121316] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {platform}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {fullPostText.length} chars
                </span>
              </div>

              {/* Hands-On 1-Click Polish Helpers */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleAddEmoji}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#FEFCE8] px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                >
                  <SmilePlus className="h-3 w-3" />
                  <span>Add Spark</span>
                </button>
                <button
                  type="button"
                  onClick={handleShorten}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F3E8FF] px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                >
                  <Scissors className="h-3 w-3" />
                  <span>Make Shorter</span>
                </button>
              </div>
            </div>

            {/* Editable Hook */}
            <div>
              <label
                htmlFor="studio-hook"
                className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
              >
                Opening Hook (Editable)
              </label>
              <input
                id="studio-hook"
                type="text"
                value={draftHook}
                onChange={(e) => setDraftHook(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Editable Body */}
            <div>
              <label
                htmlFor="studio-body"
                className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
              >
                Main Caption / Promotional Message (Editable)
              </label>
              <textarea
                id="studio-body"
                rows={4}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                className="w-full resize-y rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs leading-relaxed text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Editable CTA */}
            <div>
              <label
                htmlFor="studio-cta"
                className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
              >
                Call To Action (Editable)
              </label>
              <input
                id="studio-cta"
                type="text"
                value={draftCta}
                onChange={(e) => setDraftCta(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#ECFDF5]/60 px-3 py-2 text-xs font-semibold text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Clickable Hashtag Toggles */}
            {hashtags.length > 0 && (
              <div>
                <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <Hash className="h-3 w-3" />
                  Click Hashtags to Include / Remove
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {hashtags.map((tag) => {
                    const included = activeHashtags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleHashtag(tag)}
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                          included
                            ? 'border-[#BAE6FD]/80 bg-[#121316] text-white'
                            : 'border-[#E2E8F0] bg-slate-100 text-slate-400 line-through'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopyFullPost}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
              copied
                ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_20px_rgba(125,211,252,0.75)]'
                : 'border-[#E2E8F0] bg-[#FAF9F6] text-[#121316] hover:bg-[#121316] hover:text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#BAE6FD]" />
                <span>Copied Full Post!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Ready-to-Post Content</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
