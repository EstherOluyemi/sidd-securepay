
import { Component } from '@angular/core';

interface PricingFeature {
  description: string;
}

interface CardPricing {
  title: string;
  rate: string;
  features: PricingFeature[];
}

interface PricingTier {
  description: string;
  fee: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [],
  templateUrl: './pricing.html',
})
export class Pricing {
  readonly cardPricing: CardPricing[] = [
    {
      title: 'For Local Transactions',
      rate: '1.5% + NGN 100',
      features: [
        {
          description: 'NGN 100 fee waived for transactions under NGN 2,500',
        },
        {
          description:
            "Local card transaction fees are capped at NGN 2,000, meaning that's the absolute maximum you'll ever pay in fees per transaction.",
        },
      ],
    },
    {
      title: 'For International Transactions',
      rate: '3.9% + NGN 100',
      features: [
        {
          description:
            'Get paid by your customers from all over the world.',
        },
        {
          description:
            'International cards are charged and settled in Naira by default, but you can also choose to get settled in USD.',
        },
      ],
    },
  ];

  readonly transferTiers: PricingTier[] = [
    {
      description: 'Transfers of NGN 5,000 and below',
      fee: 'NGN 10 per Transfer',
    },
    {
      description: 'Transfers between NGN 5,001 and NGN 50,000',
      fee: 'NGN 25 per Transfer',
    },
    {
      description: 'Transfers above NGN 50,000',
      fee: 'NGN 50 per Transfer',
    },
  ];

  readonly virtualAccount = {
    description: 'Dedicated Virtual Accounts (DVA)',
    fee: '1% per transaction (capped at NGN 300)',
  };

  readonly virtualTerminal: PricingTier[] = [
    {
      description: 'Transfers',
      fee: '1% capped at NGN 300',
    },
    {
      description: 'USSD Transactions',
      fee: '1.5% + NGN 100 capped at NGN 2,000 (NGN 100 waived for transactions under NGN 2,500)',
    },
    {
      description: 'Local Card Transactions',
      fee: '1.5% + NGN 100 capped at NGN 2,000 (NGN 100 waived for transactions under NGN 2,500)',
    },
    {
      description: 'International Card Transactions',
      fee: '3.9% + NGN 100',
    },
  ];
}
