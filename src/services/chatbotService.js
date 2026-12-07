import { GoogleGenAI } from '@google/genai';

const CHAT_TIMEOUT_MS = 6000;

function buildSmartFallbackReply(question, profile, plan, simulateDropoff) {
  const q = question.toLowerCase();
  const business = profile?.businessName || 'your business';
  const location = profile?.location || 'your city';
  const budget = Number(profile?.budget || 5000).toLocaleString('en-IN');
  const offers = plan?.promotionalOffers || [];
  const personas = plan?.customerGroups || [];
  const timeline = plan?.campaignTimeline || [];
  const scenario = simulateDropoff
    ? plan?.analytics?.week2Dropoff
    : plan?.analytics?.baseline;

  if (q.includes('budget') || q.includes('₹') || q.includes('spend') || q.includes('money')) {
    const rawBudget = Number(profile?.budget || 5000);
    const reelsShare = Math.round(rawBudget * 0.4).toLocaleString('en-IN');
    const whatsappShare = Math.round(rawBudget * 0.3).toLocaleString('en-IN');
    const offersShare = Math.round(rawBudget * 0.3).toLocaleString('en-IN');
    return `For ${business} (₹${budget}/mo in ${location}), split your budget into 3 focused buckets:\n• ₹${reelsShare} (40%) — Geo-targeted Instagram Reels within 5 km\n• ₹${whatsappShare} (30%) — WhatsApp flash deals for repeat locals\n• ₹${offersShare} (30%) — Counter QR / promo incentives (${offers[0]?.promoCode || 'launch discount'})`;
  }

  if (q.includes('promo') || q.includes('offer') || q.includes('discount') || q.includes('code')) {
    if (offers.length > 0) {
      return `Your strongest offers for ${business} right now:\n${offers
        .map((o) => `• ${o.offerTitle} (Code: ${o.promoCode}) — ${o.discountMechanic}`)
        .join('\n')}\nTip: Feature ${offers[0].promoCode} in your WhatsApp broadcast first to trigger immediate walk-ins.`;
    }
  }

  if (
    q.includes('drop') ||
    q.includes('roi') ||
    q.includes('analytics') ||
    q.includes('redemption') ||
    q.includes('visit') ||
    q.includes('metric')
  ) {
    const insight = scenario?.advisorInsights?.[0];
    if (insight) {
      return `Current Snapshot (${simulateDropoff ? 'Week 2 Drop-off' : 'Week 1 Forecast'}):\n• Reach: ${scenario?.kpis?.estimatedReach?.value || '—'} | Redemptions: ${scenario?.kpis?.couponRedemptions?.value || '—'} | ROI: ${scenario?.kpis?.projectedROI?.value || '—'}\n\nTop AI Fix: ${insight.actionableFix}`;
    }
  }

  if (q.includes('reel') || q.includes('instagram') || q.includes('whatsapp') || q.includes('copy') || q.includes('post') || q.includes('caption')) {
    const hook = plan?.socialCopy?.instagramReel?.hook;
    return `Here is your highest-converting hook for ${business}:\n"${hook || `Discover ${profile?.heroProduct} right here in ${location}!`}"\n\nPair this with a 15-second vertical video showing the product up close, and put code ${offers[0]?.promoCode || 'LOCAL20'} in the first line of the caption + WhatsApp broadcast.`;
  }

  if (q.includes('audience') || q.includes('customer') || q.includes('persona') || q.includes('who')) {
    if (personas.length > 0) {
      return `Top customer segments for ${business} in ${location}:\n${personas
        .map((p) => `• ${p.name} (${p.ageRange}) — Peak: ${p.peakHours} via ${p.bestChannel}`)
        .join('\n')}`;
    }
  }

  if (q.includes('plan') || q.includes('timeline') || q.includes('day') || q.includes('campaign')) {
    if (timeline.length > 0) {
      return `Your 5-day sprint for ${business}:\n${timeline
        .slice(0, 3)
        .map((d) => `• ${d.day} (${d.channel}): ${d.actionItem}`)
        .join('\n')}\nCheck Tab 2 ("Campaign Planner & Social Copy") for all 5 days and ready-to-copy posts.`;
    }
  }

  return `For ${business} (${profile?.heroProduct} in ${location}, ₹${budget}/mo budget), start by posting Day 1's Google My Business update, then run code ${offers[0]?.promoCode || 'PROMO20'} on Instagram Reels and WhatsApp to convert local views into visits. Ask me about budget splits, promo codes, Reel hooks, or fixing funnel drop-offs!`;
}

export async function askMarketingAssistant({
  question,
  activeProfile,
  marketingPlan,
  simulateDropoff,
  engineMode,
}) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey || engineMode === 'demo') {
    return {
      reply: buildSmartFallbackReply(
        question,
        activeProfile,
        marketingPlan,
        simulateDropoff
      ),
      source: 'fallback',
    };
  }

  const controller = new AbortController();
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error('CHAT_TIMEOUT'));
    }, CHAT_TIMEOUT_MS);
  });

  const contextPrompt = `You are MarketMate AI, a concise, practical marketing assistant for small businesses in India.
Active Business Context:
- Name: ${activeProfile?.businessName}
- Category: ${activeProfile?.category}
- Hero Product: ${activeProfile?.heroProduct}
- Location: ${activeProfile?.location}
- Monthly Budget: ₹${activeProfile?.budget}
- Active Promo Codes: ${(marketingPlan?.promotionalOffers || [])
    .map((o) => `${o.promoCode} (${o.offerTitle})`)
    .join(', ')}
- Scenario: ${simulateDropoff ? 'Week 2 Funnel Drop-off' : 'Week 1 Healthy Forecast'}

User Question: ${question}

Respond in 3-5 crisp, actionable bullet points or short sentences tailored specifically to this business. Avoid fluff.`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const apiPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contextPrompt,
      config: {
        temperature: 0.6,
        abortSignal: controller.signal,
      },
    });

    const response = await Promise.race([apiPromise, timeoutPromise]);
    clearTimeout(timeoutId);

    const text = response?.text?.trim();
    if (!text) {
      throw new Error('EMPTY_CHAT_RESPONSE');
    }

    return { reply: text, source: 'gemini' };
  } catch {
    clearTimeout(timeoutId);
    return {
      reply: buildSmartFallbackReply(
        question,
        activeProfile,
        marketingPlan,
        simulateDropoff
      ),
      source: 'fallback',
    };
  }
}
