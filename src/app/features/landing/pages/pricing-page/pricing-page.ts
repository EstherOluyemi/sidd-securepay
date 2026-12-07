import { Component } from '@angular/core';

import { Pricing } from '../../components/pricing/pricing';
import { SalesCta } from '../../components/sales-cta/sales-cta';

@Component({
  imports: [Pricing, SalesCta],
  selector: 'app-pricing-page',
  styleUrl: './pricing-page.css',
  templateUrl: './pricing-page.html',
})
export class PricingPage {}
