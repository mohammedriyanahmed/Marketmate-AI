import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Clock,
  Radio,
  AlertTriangle,
  Tag,
  Target,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

const PERSONA_PASTELS = [
  'bg-[#F3E8FF]/75',
  'bg-[#ECFDF5]/80',
  'bg-[#FFF1F2]/80',
];

const OFFER_PASTELS = [
  'bg-[#FEFCE8]/85',
  'bg-[#ECFDF5]/80',
];

export default function AudienceOffersTab({
  customerGroups = [],
  promotionalOffers = [],
  onNotify,
}) {
  const [copiedCode, setCopiedCode] = useState(null);
  const [selectedPersonaIdx, setSelectedPersonaIdx] = useState(null);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedCode(code);
    onNotify?.({
      type: 'task',
      title: `Promo Code ${code} Copied`,
      message: 'Ready to paste into your WhatsApp broadcast or counter offer card.',
      metricHighlight: `Active Code: ${code}`,
    });
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Section 1: Target Customer Groups */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F3E8FF] text-[#121316]">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#121316]">Target Customer Groups</h3>
              <p className="text-xs text-slate-600">
                Click any persona card to focus it — tailored to your product & location
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-white/80 px-3 py-1 text-xs font-semibold text-[#121316] backdrop-blur-md">
            {customerGroups.length} Personas
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {customerGroups.map((persona, index) => {
            const isSelected = selectedPersonaIdx === index;
            const pastelBg = PERSONA_PASTELS[index % PERSONA_PASTELS.length];

            return (
              <motion.article
                key={`${persona.name}-${index}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  setSelectedPersonaIdx((prev) => (prev === index ? null : index))
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPersonaIdx((prev) => (prev === index ? null : index));
                  }
                }}
                aria-pressed={isSelected}
                className="relative rounded-2xl focus:outline-none"
              >
                {isSelected && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: [0.65, 0.95, 0.65] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-[#BAE6FD] via-[#7DD3FC] to-[#E0F2FE] blur-md"
                  />
                )}
                <div
                  className={`relative z-10 flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-5 shadow-sm backdrop-blur-md transition-all duration-300 ${
                    isSelected
                      ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_26px_rgba(125,211,252,0.7)]'
                      : `${pastelBg} border-[#E2E8F0] text-[#121316] hover:border-[#BAE6FD] hover:shadow-md`
                  }`}
                >
                <div>
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h4
                      className={`text-sm font-bold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#121316]'
                      }`}
                    >
                      {persona.name}
                    </h4>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#E9D5FF]/40 bg-white/10 text-[#F3E8FF]'
                          : 'border-[#E2E8F0] bg-white/80 text-[#121316]'
                      }`}
                    >
                      {persona.ageRange}
                    </span>
                  </div>

                  <div
                    className={`mb-4 rounded-xl border p-3 transition-colors ${
                      isSelected
                        ? 'border-white/10 bg-white/[0.07]'
                        : 'border-[#E2E8F0]/80 bg-white/65'
                    }`}
                  >
                    <p
                      className={`mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                        isSelected ? 'text-[#FEFCE8]' : 'text-slate-600'
                      }`}
                    >
                      <AlertTriangle
                        className={`h-3 w-3 ${
                          isSelected ? 'text-[#FECDD3]' : 'text-amber-600'
                        }`}
                      />
                      Core Pain Point
                    </p>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {persona.painPoint}
                    </p>
                  </div>
                </div>

                <div
                  className={`space-y-2 border-t pt-3 text-xs ${
                    isSelected ? 'border-white/15' : 'border-[#E2E8F0]'
                  }`}
                >
                  <div
                    className={`flex items-start gap-2 ${
                      isSelected ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <Radio
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[#F3E8FF]' : 'text-[#121316]'
                      }`}
                    />
                    <div>
                      <span
                        className={`font-semibold ${
                          isSelected ? 'text-white' : 'text-[#121316]'
                        }`}
                      >
                        Best Channel:{' '}
                      </span>
                      <span>{persona.bestChannel}</span>
                    </div>
                  </div>
                  <div
                    className={`flex items-start gap-2 ${
                      isSelected ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <Clock
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[#A7F3D0]' : 'text-emerald-700'
                      }`}
                    />
                    <div>
                      <span
                        className={`font-semibold ${
                          isSelected ? 'text-white' : 'text-[#121316]'
                        }`}
                      >
                        Peak Hours:{' '}
                      </span>
                      <span>{persona.peakHours}</span>
                    </div>
                  </div>
                </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* Section 2: Promotional Offers & Discounts */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#ECFDF5] text-[#121316]">
              <Tag className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#121316]">
                Promotional Offers & Discounts
              </h3>
              <p className="text-xs text-slate-600">
                Margin-safe promo hooks engineered to convert views into walk-ins
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-[#ECFDF5]/90 px-3 py-1 text-xs font-semibold text-[#121316]">
            Ready to Launch
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {promotionalOffers.map((offer, index) => {
            const isCopied = copiedCode === offer.promoCode;
            const pastelBg = OFFER_PASTELS[index % OFFER_PASTELS.length];

            return (
              <motion.article
                key={`${offer.promoCode}-${index}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] ${pastelBg} p-5 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md`}
              >
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#121316]">
                      <Sparkles className="h-3 w-3 text-[#121316]" />
                      Offer #{index + 1}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#121316]">{offer.offerTitle}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {offer.discountMechanic}
                  </p>

                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-white/70 p-3 text-xs text-slate-700">
                    <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <div>
                      <span className="font-semibold text-[#121316]">Target Goal: </span>
                      <span>{offer.targetGoal}</span>
                    </div>
                  </div>
                </div>

                {/* Promo Code Strip */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#CBD5E1] bg-white/85 px-3.5 py-2.5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Promo Code
                    </p>
                    <p className="font-mono text-sm font-extrabold tracking-wide text-[#121316]">
                      {offer.promoCode}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCopyCode(offer.promoCode)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isCopied
                        ? 'border-[#A7F3D0]/60 bg-[#121316] text-white'
                        : 'border-[#E2E8F0] bg-[#FAF9F6] text-[#121316] shadow-sm hover:bg-[#121316] hover:text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#A7F3D0]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
