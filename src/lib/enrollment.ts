// Course pricing config
// Flat rate: ₹2,500 per month. No discounts on per-month rate.
// 3-months is marked as highly recommended for better value & outcomes.

export const COURSE_PRICING = {
  '2-months': {
    label: '2 Months',
    monthlyRate: 2500,
    months: 2,
    price: 5000,
    recommended: false,
    perks: [
      'Apply to curated roles',
      'Resume + LinkedIn review',
      '2 months mentor access',
    ],
  },
  '3-months': {
    label: '3 Months',
    monthlyRate: 2500,
    months: 3,
    price: 7500,
    recommended: true,
    perks: [
      'Everything in 2 Months',
      '1 extra month of mentor access',
      'Mock interviews + offer support',
      'Higher placement success rate',
    ],
  },
} as const;

export type Duration = keyof typeof COURSE_PRICING;

export function calculatePrice(duration: Duration) {
  const base = COURSE_PRICING[duration];
  return {
    final: base.price,
    monthlyRate: base.monthlyRate,
    months: base.months,
  };
}
