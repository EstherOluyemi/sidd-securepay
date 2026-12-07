import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { TrustedBrands } from '../../components/trusted-brands/trusted-brands';
import { KeyValues } from '../../components/key-values/key-values';
import { DeveloperIntegration } from '../../components/developer-integration/developer-integration';
import { BusinessResults } from '../../components/business-results/business-results';
import { Testimonials } from '../../components/testimonials/testimonials';
import { SalesCta } from '../../components/sales-cta/sales-cta';
import { Faq } from '../../components/faq/faq';

@Component({
  imports: [
    Hero,
    TrustedBrands,
    KeyValues,
    DeveloperIntegration,
    BusinessResults,
    Testimonials,
    SalesCta,
    Faq,
  ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
