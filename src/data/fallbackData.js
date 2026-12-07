export const BUSINESS_CATEGORIES = [
  'Café & Bakery',
  'Cloud Kitchen',
  'Salon & Spa',
  'Boutique Gym',
  'Local Retail',
  'Home-Based Business',
];

export const DEMO_CAFE_PROFILE = {
  businessName: 'Brew & Crumb',
  category: 'Café & Bakery',
  heroProduct: 'Artisanal Cold Brew & High-Protein Brownies',
  location: 'Bidar, Karnataka',
  budget: '5000',
};

export const fallbackData = {
  businessProfile: { ...DEMO_CAFE_PROFILE },
  strategyHeadline:
    'Hyper-local café growth engine pairing college & fitness footfall with zero-waste evening flash offers.',
  customerGroups: [
    {
      name: 'College & Exam-Prep Hustlers',
      ageRange: '18–24 yrs',
      painPoint:
        'Need affordable, calm spots with reliable Wi-Fi and clean caffeine without sugary café markups.',
      bestChannel: 'Instagram Reels & College WhatsApp Groups',
      peakHours: '3:00 PM – 7:30 PM',
    },
    {
      name: 'Morning Fitness & Gym Regulars',
      ageRange: '23–36 yrs',
      painPoint:
        'Crave post-workout treats that satisfy chocolate cravings without ruining daily protein macros.',
      bestChannel: 'WhatsApp Broadcast & Gym Partner Flyers',
      peakHours: '7:30 AM – 10:30 AM',
    },
    {
      name: 'Remote Workers & Weekend Families',
      ageRange: '27–45 yrs',
      painPoint:
        'Struggle to find specialty cold brew and fresh artisanal bakes locally in Bidar without ordering out-of-town.',
      bestChannel: 'Google Maps / My Business & Local Search',
      peakHours: '11:00 AM – 2:00 PM & Weekends',
    },
  ],
  promotionalOffers: [
    {
      offerTitle: 'Post-Workout Fuel Combo',
      discountMechanic:
        '20% OFF when pairing any Artisanal Cold Brew with a High-Protein Brownie between 8 AM – 11 AM.',
      targetGoal: 'Drive recurring morning footfall from nearby gyms and fitness studios.',
      promoCode: 'PROBREW20',
    },
    {
      offerTitle: 'Happy Hour 4–6 PM Study Pass',
      discountMechanic:
        'Buy 1 Cold Brew, Get 50% OFF the 2nd drink or brownie when bringing a friend before 6 PM.',
      targetGoal: 'Boost slow afternoon table occupancy and double group ticket size.',
      promoCode: 'CRUMB4TO6',
    },
  ],
  campaignTimeline: [
    {
      day: 'Day 1',
      channel: 'Google My Business',
      actionItem:
        'Refresh Business Profile with 5 crisp photos of Cold Brew pours & protein brownie nutrition tags; publish the Morning Fuel launch post.',
      expectedOutcome: '+35% local Maps direction clicks within Bidar.',
      successRate: 76,
      isHighestResponse: false,
      whatWorked:
        'Fresh Cold Brew photos and clear morning opening hours boosted Google Maps direction taps.',
      whatDidntWork:
        'Text-only menu descriptions without prices made some first-time searchers hesitate.',
      whatToImprove:
        'Add clear ₹ combo pricing directly on the first 2 uploaded menu photos.',
    },
    {
      day: 'Day 2',
      channel: 'Instagram Reels',
      actionItem:
        'Post a 15-second slow-motion cold brew swirl + macro-friendly brownie cut Reel; boost with ₹1,000 geo-targeted within 5 km of Bidar.',
      expectedOutcome: '4,500–6,000 hyper-local views and 120+ profile visits.',
      successRate: 62,
      isHighestResponse: false,
      whatWorked:
        'Slow-motion pour visuals grabbed attention fast and earned strong local video saves.',
      whatDidntWork:
        'Many viewers watched and liked the Reel but did not walk in the same day.',
      whatToImprove:
        'Overlay the exact Bidar landmark and 20% off code in bold text during the first 2 seconds.',
    },
    {
      day: 'Day 3',
      channel: 'WhatsApp Broadcast',
      actionItem:
        'Send a personalized broadcast list message with the PROBREW20 code to past customers and local gym trainer referrals.',
      expectedOutcome: '25–35 direct table/takeaway orders.',
      successRate: 88,
      isHighestResponse: true,
      whatWorked:
        'Direct personal WhatsApp message with the ready-to-show PROBREW20 deal drove immediate walk-ins and pre-orders.',
      whatDidntWork:
        'Messages sent after 1 PM received noticeably fewer replies than morning sends.',
      whatToImprove:
        'Send the broadcast between 7:30 AM – 8:30 AM right as gym regulars finish workouts.',
    },
    {
      day: 'Day 4',
      channel: 'Instagram Stories & Polls',
      actionItem:
        'Run a 24-hour "Roast vs. Fudge" story poll and DM every voter an exclusive 4–6 PM CRUMB4TO6 pass.',
      expectedOutcome: '45+ warm DM conversations and afternoon walk-ins.',
      successRate: 71,
      isHighestResponse: false,
      whatWorked:
        'Interactive 1-tap poll got high student participation and made DM replies feel natural.',
      whatDidntWork:
        'Typing out the CRUMB4TO6 code manually slowed down a few afternoon claims.',
      whatToImprove:
        'Share a scannable digital pass image in the DM so customers just flash their phone at checkout.',
    },
    {
      day: 'Day 5',
      channel: 'In-Store QR + Weekend Push',
      actionItem:
        'Place counter QR tent cards inviting guests to leave a Google review for a free mini brownie bite on their next visit.',
      expectedOutcome: '18+ new 5-star reviews & higher organic search rank.',
      successRate: 79,
      isHighestResponse: false,
      whatWorked:
        'Instant free mini brownie reward at the billing counter converted happy dine-in guests into reviewers.',
      whatDidntWork:
        'Takeaway bags did not include the QR slip, missing delivery and pickup feedback.',
      whatToImprove:
        'Drop a small thank-you sticker with the Google review QR code onto every takeaway box.',
    },
  ],
  socialCopy: {
    instagramReel: {
      title: 'Instagram Reel Hook & Caption',
      hook: 'POV: You finally found 18g-protein brownies & slow-steeped cold brew right here in Bidar.',
      caption:
        'Skip the sugar crash. Our 18-hour Artisanal Cold Brew pairs with freshly baked High-Protein Fudge Brownies—crafted for morning lifters, late-afternoon coders, and weekend coffee lovers in Bidar.\n\nUse code PROBREW20 before 11 AM for 20% off your combo!',
      hashtags:
        '#BrewAndCrumb #BidarFoodies #BidarCafe #ColdBrewIndia #HighProteinDessert #HealthyTreats #SupportLocalBidar',
    },
    whatsappBroadcast: {
      title: 'WhatsApp Broadcast Message',
      message:
        'Hey there! Craving an afternoon pick-me-up without the guilt?\n\nAt *Brew & Crumb (Bidar)*, our fresh batch of *High-Protein Brownies* just came out of the oven—paired with 18-hr *Artisanal Cold Brew*.\n\n*Exclusive Local Offer (Today 4 PM – 6 PM):*\nShow code *CRUMB4TO6* at the counter to get *50% OFF* your 2nd Cold Brew or Brownie when you drop by with a friend!\n\nReply "MENU" to reserve your table or pre-order for quick pickup.',
    },
    googleMyBusiness: {
      title: 'Google My Business Update',
      updateText:
        'New at Brew & Crumb, Bidar! Beat the heat and fuel your day with our 18-hour Artisanal Cold Brew and freshly baked High-Protein Brownies. Open daily from 7:30 AM with free high-speed Wi-Fi, calm study/work seating, and 20% OFF morning combos using code PROBREW20 (8 AM – 11 AM). Tap Directions to visit us today!',
      callToAction: 'Get Offer / Visit Store',
    },
  },
  analytics: {
    baseline: {
      kpis: {
        estimatedReach: {
          label: 'Estimated Local Reach',
          value: '8,450',
          numericProgress: 76,
          trend: '+34% vs baseline',
          trendPositive: true,
          subtext: 'Within 5 km radius of Bidar',
        },
        engagementRate: {
          label: 'Engagement Rate',
          value: '5.4%',
          numericProgress: 68,
          trend: '+1.8% above avg',
          trendPositive: true,
          subtext: 'Reels saves, shares & story replies',
        },
        couponRedemptions: {
          label: 'Coupon Redemptions',
          value: '4.8%',
          numericProgress: 64,
          trend: '68 redemptions',
          trendPositive: true,
          subtext: 'PROBREW20 & CRUMB4TO6 walk-ins',
        },
        projectedROI: {
          label: 'Projected Monthly ROI',
          value: '3.2x',
          numericProgress: 80,
          trend: '₹16,000 est. rev',
          trendPositive: true,
          subtext: 'On ₹5,000 marketing spend',
        },
      },
      advisorInsights: [
        {
          issueDetected:
            'Morning hours (8 AM – 10 AM) show strong protein brownie interest, but cold brew add-on attach rate is only 42%.',
          actionableFix:
            'Bundle both items at the counter with a ₹199 "Lift & Sip" morning price card so baristas upsell automatically without extra ad spend.',
          impactTag: 'Est. +₹3,800/mo AOV lift',
        },
        {
          issueDetected:
            'Google Maps views spike on Fridays, yet fewer than 15% of visitors currently save directions.',
          actionableFix:
            'Pin your 4–6 PM Happy Hour photo and landmark directions in your Google My Business Q&A section every Thursday evening.',
          impactTag: '+22% weekend walk-ins',
        },
      ],
    },
    week2Dropoff: {
      kpis: {
        estimatedReach: {
          label: 'Estimated Local Reach',
          value: '12,400',
          numericProgress: 92,
          trend: '+48% Reel spike',
          trendPositive: true,
          subtext: 'High Instagram Reel views',
        },
        engagementRate: {
          label: 'Engagement Rate',
          value: '6.1%',
          numericProgress: 72,
          trend: 'Likes up, DMs flat',
          trendPositive: false,
          subtext: 'Passive scrollers outside 5 km',
        },
        couponRedemptions: {
          label: 'Coupon Redemptions',
          value: '1.4%',
          numericProgress: 22,
          trend: '-3.4% drop-off',
          trendPositive: false,
          subtext: 'Only 19 in-store claims',
        },
        projectedROI: {
          label: 'Projected Monthly ROI',
          value: '1.3x',
          numericProgress: 34,
          trend: '₹6,500 est. rev',
          trendPositive: false,
          subtext: 'Below 2.5x healthy target',
        },
      },
      advisorInsights: [
        {
          issueDetected:
            'High Reel views (12,400) but low store visits (1.4% coupon redemption)—ad reach is leaking to passive viewers outside immediate walking/driving distance.',
          actionableFix:
            "Shift ₹1,500 budget from broad Reel boosts to a WhatsApp 'Buy 1 Get 1 Free before 6 PM' flash deal targeting loyal locals within 3 km.",
          impactTag: 'Recover +3.2% redemption rate',
        },
        {
          issueDetected:
            'Promo code CRUMB4TO6 requires manual typing in DMs, causing 60% drop-off before checkout.',
          actionableFix:
            'Replace manual codes with a 1-tap WhatsApp click-to-claim link and flash a 4-hour countdown timer in afternoon Stories.',
          impactTag: '+28 walk-in orders/wk',
        },
      ],
    },
  },
};
