import { GoogleGenAI, Type } from '@google/genai';
import { fallbackData } from '../data/fallbackData';

const REQUEST_TIMEOUT_MS = 6000;

const kpiMetricSchema = {
  type: Type.OBJECT,
  properties: {
    label: { type: Type.STRING },
    value: { type: Type.STRING },
    numericProgress: { type: Type.NUMBER },
    trend: { type: Type.STRING },
    trendPositive: { type: Type.BOOLEAN },
    subtext: { type: Type.STRING },
  },
  required: ['label', 'value', 'numericProgress', 'trend', 'trendPositive', 'subtext'],
};

const analyticsScenarioSchema = {
  type: Type.OBJECT,
  properties: {
    kpis: {
      type: Type.OBJECT,
      properties: {
        estimatedReach: kpiMetricSchema,
        engagementRate: kpiMetricSchema,
        couponRedemptions: kpiMetricSchema,
        projectedROI: kpiMetricSchema,
      },
      required: ['estimatedReach', 'engagementRate', 'couponRedemptions', 'projectedROI'],
    },
    advisorInsights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          issueDetected: { type: Type.STRING },
          actionableFix: { type: Type.STRING },
          impactTag: { type: Type.STRING },
        },
        required: ['issueDetected', 'actionableFix', 'impactTag'],
      },
    },
  },
  required: ['kpis', 'advisorInsights'],
};

const marketingPlanSchema = {
  type: Type.OBJECT,
  properties: {
    strategyHeadline: { type: Type.STRING },
    customerGroups: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          ageRange: { type: Type.STRING },
          painPoint: { type: Type.STRING },
          bestChannel: { type: Type.STRING },
          peakHours: { type: Type.STRING },
        },
        required: ['name', 'ageRange', 'painPoint', 'bestChannel', 'peakHours'],
      },
    },
    promotionalOffers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          offerTitle: { type: Type.STRING },
          discountMechanic: { type: Type.STRING },
          targetGoal: { type: Type.STRING },
          promoCode: { type: Type.STRING },
        },
        required: ['offerTitle', 'discountMechanic', 'targetGoal', 'promoCode'],
      },
    },
    campaignTimeline: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING },
          channel: { type: Type.STRING },
          actionItem: { type: Type.STRING },
          expectedOutcome: { type: Type.STRING },
          successRate: { type: Type.NUMBER },
          isHighestResponse: { type: Type.BOOLEAN },
          whatWorked: { type: Type.STRING },
          whatDidntWork: { type: Type.STRING },
          whatToImprove: { type: Type.STRING },
        },
        required: [
          'day',
          'channel',
          'actionItem',
          'expectedOutcome',
          'successRate',
          'isHighestResponse',
          'whatWorked',
          'whatDidntWork',
          'whatToImprove',
        ],
      },
    },
    socialCopy: {
      type: Type.OBJECT,
      properties: {
        instagramReel: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            hook: { type: Type.STRING },
            caption: { type: Type.STRING },
            hashtags: { type: Type.STRING },
          },
          required: ['title', 'hook', 'caption', 'hashtags'],
        },
        whatsappBroadcast: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            message: { type: Type.STRING },
          },
          required: ['title', 'message'],
        },
        googleMyBusiness: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            updateText: { type: Type.STRING },
            callToAction: { type: Type.STRING },
          },
          required: ['title', 'updateText', 'callToAction'],
        },
      },
      required: ['instagramReel', 'whatsappBroadcast', 'googleMyBusiness'],
    },
    analytics: {
      type: Type.OBJECT,
      properties: {
        baseline: analyticsScenarioSchema,
        week2Dropoff: analyticsScenarioSchema,
      },
      required: ['baseline', 'week2Dropoff'],
    },
  },
  required: [
    'strategyHeadline',
    'customerGroups',
    'promotionalOffers',
    'campaignTimeline',
    'socialCopy',
    'analytics',
  ],
};

function buildPrompt(profile) {
  return `You are MarketMate AI, an expert hyper-local marketing strategist for small businesses in India.
Generate a complete, practical, high-converting marketing plan tailored specifically to this business:

- Business Name: ${profile.businessName}
- Category / Niche: ${profile.category}
- Hero Product / Service: ${profile.heroProduct}
- Target Location / City: ${profile.location}
- Monthly Marketing Budget: ₹${profile.budget}

Requirements:
1. strategyHeadline: 1 crisp sentence summarizing the growth angle.
2. customerGroups: Exactly 3 distinct local customer personas with realistic pain points, best channels, and peak hours.
3. promotionalOffers: Exactly 2 margin-safe promotional offers with memorable uppercase promo codes (no spaces).
4. campaignTimeline: Exactly 5 days ("Day 1" through "Day 5") tailored to a ₹${profile.budget} monthly budget, each with successRate (0-100), exactly one day marked isHighestResponse: true, plus plain-English whatWorked, whatDidntWork, and whatToImprove insights.
5. socialCopy: Ready-to-post copy for Instagram Reel (hook, caption, hashtags), WhatsApp Broadcast (formatted for local customers), and Google My Business Update.
6. analytics:
   - baseline: Healthy Week 1 forecast KPIs (estimatedReach, engagementRate, couponRedemptions, projectedROI with numericProgress 0-100) and 2 advisorInsights.
   - week2Dropoff: A realistic Week 2 bottleneck scenario (e.g., high social reach/views like 12,400 but low coupon redemptions around 1.4% and lower ROI) plus 2 specific, budget-aware advisorInsights (issueDetected + actionableFix referencing ₹ allocations and promo pivots).`;
}

export function hasGeminiApiKey() {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof key === 'string' && key.trim().length > 0;
}

/**
 * Generates a full marketing plan in one master Gemini 2.5 Flash call.
 * Automatically falls back to fallbackData if no API key is present,
 * the request fails, or it exceeds 6 seconds.
 */
export async function generateMarketingPlan(profile) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return {
      data: {
        ...fallbackData,
        businessProfile: { ...fallbackData.businessProfile },
      },
      source: 'fallback',
      fallbackReason: 'no-key',
    };
  }

  const controller = new AbortController();
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error('TIMEOUT'));
    }, REQUEST_TIMEOUT_MS);
  });

  try {
    const ai = new GoogleGenAI({ apiKey });

    const apiPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: buildPrompt(profile),
      config: {
        responseMimeType: 'application/json',
        responseSchema: marketingPlanSchema,
        temperature: 0.7,
        abortSignal: controller.signal,
      },
    });

    const response = await Promise.race([apiPromise, timeoutPromise]);
    clearTimeout(timeoutId);

    const rawText = response?.text;
    if (!rawText) {
      throw new Error('EMPTY_RESPONSE');
    }

    const parsed = JSON.parse(rawText);

    if (
      !Array.isArray(parsed.customerGroups) ||
      !Array.isArray(parsed.promotionalOffers) ||
      !Array.isArray(parsed.campaignTimeline) ||
      !parsed.socialCopy ||
      !parsed.analytics
    ) {
      throw new Error('INVALID_SCHEMA');
    }

    return {
      data: {
        ...parsed,
        businessProfile: { ...profile },
      },
      source: 'gemini',
      fallbackReason: null,
    };
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err?.message === 'TIMEOUT' || err?.name === 'AbortError';

    return {
      data: {
        ...fallbackData,
        businessProfile: { ...fallbackData.businessProfile },
      },
      source: 'fallback',
      fallbackReason: isTimeout ? 'timeout' : 'error',
    };
  }
}
