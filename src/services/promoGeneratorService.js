import { GoogleGenAI, Type } from '@google/genai';

const GEN_TIMEOUT_MS = 6000;

const promoSchema = {
  type: Type.OBJECT,
  properties: {
    hook: { type: Type.STRING },
    body: { type: Type.STRING },
    hashtags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    cta: { type: Type.STRING },
  },
  required: ['hook', 'body', 'hashtags', 'cta'],
};

function buildOfflinePromoContent({
  platform,
  tone,
  promoOffer,
  customTopic,
  activeProfile,
}) {
  const business = activeProfile?.businessName || 'Brew & Crumb';
  const product = customTopic?.trim() || activeProfile?.heroProduct || 'Signature Specials';
  const location = activeProfile?.location || 'your neighborhood';
  const cityTag = location.split(',')[0].replace(/[^a-zA-Z0-9]/g, '');
  const bizTag = business.replace(/[^a-zA-Z0-9]/g, '');
  const code = promoOffer?.promoCode || '';
  const dealLine = promoOffer
    ? `Use code ${promoOffer.promoCode} — ${promoOffer.discountMechanic}`
    : `Drop by ${business} today and try it fresh!`;

  const hooksByTone = {
    'Friendly & Warm': `Made fresh for ${location}: your new favorite ${product} is waiting at ${business}.`,
    'Urgent Flash Deal': `Today only in ${location}! Don't miss ${product} ${code ? `with code ${code}` : 'at our special flash price'}.`,
    'Trendy / Gen-Z': `POV: You found the best ${product} spot in ${location} and didn't have to gatekeep it.`,
    'Professional & Crisp': `Crafted for quality: discover ${product} at ${business}, ${location}.`,
  };

  const bodiesByPlatform = {
    'Instagram Reel / Post': `We crafted ${product} to hit the spot whether you're powering through work, catching up with friends, or treating yourself in ${location}.\n\n${dealLine}\n\nSave this post & tag someone you're bringing along today!`,
    'WhatsApp Broadcast': `Hey neighbor! Quick hello from *${business}* (${location}).\n\nFresh batch of *${product}* is ready right now.\n\n*Special Deal:* ${dealLine}\n\nReply *"CLAIM"* to reserve yours or swing by before stock runs out!`,
    'Google My Business': `Visit ${business} in ${location} for freshly prepared ${product}. ${dealLine} Tap Directions to drop in today or call ahead for quick pickup.`,
    'Facebook / Local Flyer': `Looking for great ${product} right here in ${location}? Stop by ${business} this week!\n\n${dealLine}\n\nOpen daily — bring a friend or colleague along!`,
  };

  const ctasByPlatform = {
    'Instagram Reel / Post': code ? `DM "${code}" or show this Reel at the counter!` : 'Tap our bio link for Google Maps directions!',
    'WhatsApp Broadcast': code ? `Show code ${code} at checkout` : 'Reply YES to pre-book',
    'Google My Business': 'Get Directions / Claim Offer',
    'Facebook / Local Flyer': 'Visit In-Store Today',
  };

  const hashtags = [
    `#${bizTag}`,
    `#${cityTag}Local`,
    `#${cityTag}Foodies`,
    '#SupportLocalBusiness',
    code ? `#${code}` : '#SpecialOffer',
  ];

  return {
    hook: hooksByTone[tone] || hooksByTone['Friendly & Warm'],
    body: bodiesByPlatform[platform] || bodiesByPlatform['Instagram Reel / Post'],
    hashtags,
    cta: ctasByPlatform[platform] || 'Visit us today!',
  };
}

export async function generateHandsOnPromoCopy({
  platform,
  tone,
  promoOffer,
  customTopic,
  activeProfile,
  engineMode,
}) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey || engineMode === 'demo') {
    return {
      content: buildOfflinePromoContent({
        platform,
        tone,
        promoOffer,
        customTopic,
        activeProfile,
      }),
      source: 'fallback',
    };
  }

  const controller = new AbortController();
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error('PROMO_GEN_TIMEOUT'));
    }, GEN_TIMEOUT_MS);
  });

  const prompt = `Write ready-to-publish promotional social media content for an Indian small business:
- Business: ${activeProfile?.businessName} (${activeProfile?.category})
- Location: ${activeProfile?.location}
- Spotlight Product / Angle: ${customTopic?.trim() || activeProfile?.heroProduct}
- Target Platform: ${platform}
- Tone: ${tone}
- Promo Offer to include: ${
    promoOffer
      ? `${promoOffer.offerTitle} (Code: ${promoOffer.promoCode}) — ${promoOffer.discountMechanic}`
      : 'No discount code; focus on quality and local visit'
  }

Return JSON with:
- hook: catchy 1-line opening hook
- body: concise platform-formatted promotional copy
- hashtags: 4-5 relevant hashtags starting with #
- cta: clear 1-line call to action`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const apiPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: promoSchema,
        temperature: 0.75,
        abortSignal: controller.signal,
      },
    });

    const response = await Promise.race([apiPromise, timeoutPromise]);
    clearTimeout(timeoutId);

    const parsed = JSON.parse(response?.text || '{}');
    if (!parsed.hook || !parsed.body) {
      throw new Error('INVALID_PROMO_JSON');
    }

    return {
      content: {
        hook: parsed.hook,
        body: parsed.body,
        hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : [],
        cta: parsed.cta || 'Visit us today!',
      },
      source: 'gemini',
    };
  } catch {
    clearTimeout(timeoutId);
    return {
      content: buildOfflinePromoContent({
        platform,
        tone,
        promoOffer,
        customTopic,
        activeProfile,
      }),
      source: 'fallback',
    };
  }
}
