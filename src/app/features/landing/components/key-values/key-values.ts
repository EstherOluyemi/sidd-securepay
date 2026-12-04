import { Component } from '@angular/core';

interface KeyValueCard {
  id: 'collect' | 'disburse' | 'settle';
  title: string;
  description: string;
}

@Component({
  imports: [],
  selector: 'app-key-values',
  styleUrl: './key-values.css',
  templateUrl: './key-values.html',
})
export class KeyValues {
  readonly pillars: string[] = ['Collect', 'Disburse', 'Settle'];

  readonly cards: KeyValueCard[] = [
    {
      id: 'collect',
      title: 'Accept Payments, Effortlessly',
      description:
        'Offer a seamless checkout that adapts to your customers’ preferred payment methods.',
    },
    {
      id: 'disburse',
      title: 'Fast, Reliable Payouts',
      description:
        'Pay anyone, anywhere directly to their bank or mobile wallet, fast and instant.',
    },
    {
      id: 'settle',
      title: 'Settle Smarter, Grow Faster',
      description:
        'We ensure your funds are settled instantly and without delay across all supported jurisdictions.',
    },
  ];
}
