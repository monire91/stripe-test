export interface Tier {
  title: string;
  price: string;
  range: string;
  button: string;
  type: string;
  reports: string;
  usBased: boolean;
  integration: boolean;
  reconciliation: boolean;
}

export const tiers: Tier[] = [
  {
    title: 'Starter',
    price: '$299',
    range: '$0 - $15k',
    button: 'Get Started',
    type: 'Cash basis',
    reports: 'Basic Reports',
    usBased: true,
    integration: true,
    reconciliation: true,
  },
  {
    title: 'Growth',
    price: '$449',
    range: '$15k - $50k',
    button: 'Get Started',
    type: 'Modified Cash or Accrual',
    reports: 'Advanced Reports',
    usBased: true,
    integration: true,
    reconciliation: true,
  },
  {
    title: 'Scaling',
    price: '$649',
    range: '$50k - $100k',
    button: 'Get Started',
    type: 'Modified Cash or Accrual',
    reports: 'Advanced Reports',
    usBased: true,
    integration: true,
    reconciliation: true,
  },
  {
    title: 'Enterprise',
    price: '$899',
    range: '$100k+',
    button: 'Get Started',
    type: 'Modified Cash or Accrual',
    reports: 'CFO-Type Insights',
    usBased: true,
    integration: true,
    reconciliation: true,
  },
];