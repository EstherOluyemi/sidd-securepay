import { Routes } from '@angular/router';

import { Home } from './features/landing/pages/home/home';
import { PricingPage } from './features/landing/pages/pricing-page/pricing-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'SecurePay | Seamless Payments',
  },
  {
    path: 'pricing',
    component: PricingPage,
    title: 'Pricing | SecurePay',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
