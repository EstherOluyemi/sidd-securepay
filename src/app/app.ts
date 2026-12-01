
import { Component } from '@angular/core';

import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { CookieConsent } from './shared/components/cookie-consent/cookie-consent';

import { Hero } from './features/landing/components/hero/hero';
import { TrustedBrands } from './features/landing/components/trusted-brands/trusted-brands';
import { KeyValues } from './features/landing/components/key-values/key-values';
import { DeveloperIntegration } from './features/landing/components/developer-integration/developer-integration';
import { BusinessResults } from './features/landing/components/business-results/business-results';
import { Testimonials } from './features/landing/components/testimonials/testimonials';
import { SalesCta } from './features/landing/components/sales-cta/sales-cta';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    TrustedBrands,
    KeyValues,
    DeveloperIntegration,
    BusinessResults,
    Testimonials,
    SalesCta,
    Footer,
    CookieConsent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App { }
