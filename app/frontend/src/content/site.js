/** Locale-independent data shared by every language pack. */

export const PROMO_ENDS_AT = '2026-12-10T23:59:59+08:00';

export const ANNUAL_DISCOUNT = 0.5;

export const PLAN_ORDER = ['free', 'pro', 'max', 'enterprise'];

export const PLAN_PRICING = {
  free: { monthly: 0 },
  pro: { monthly: 50, credits: [100, 200, 400], highlight: true },
  max: { monthly: 200, credits: [1000, 2000, 4000] },
  enterprise: {},
};

/** Aligned by index with `trust.stats` in each language pack. */
export const STAT_VALUES = [
  { value: 170, suffix: '+' },
  { value: 1000000, suffix: '+' },
  { value: 168000 },
];

/** Aligned by index with `features.items` in each language pack. */
export const FEATURE_ICONS = ['MousePointerClick', 'Database', 'Swords', 'Plug', 'Search', 'Megaphone', 'Microscope'];

export const TRUSTED_BY = ['OpenAI', 'NVIDIA', 'Stanford', 'Google', 'Amazon', 'MIT', 'Microsoft', 'Salesforce', 'UC Berkeley', 'Tesla', 'Samsung'];
