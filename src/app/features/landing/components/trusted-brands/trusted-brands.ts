import { Component } from '@angular/core';

export interface BrandLogo {
  name: string;
  src: string;
  heightClass: string;
}

@Component({
  imports: [],
  selector: 'app-trusted-brands',
  styleUrl: './trusted-brands.css',
  templateUrl: './trusted-brands.html',
})
export class TrustedBrands {
  readonly brands: BrandLogo[] = [
    { name: 'United Bank for Africa', src: '/images/brands/uba.svg', heightClass: 'h-7' },
    { name: 'Zenith Bank', src: '/images/brands/zenith.svg', heightClass: 'h-7' },
    { name: 'Wema Bank', src: '/images/brands/wema.svg', heightClass: 'h-11' },
    { name: 'Ecobank', src: '/images/brands/ecobank.svg', heightClass: 'h-11' },
    { name: 'FirstBank', src: '/images/brands/firstbank.png', heightClass: 'h-9' },
    { name: 'Nigerian Railway Corporation', src: '/images/brands/nrc.png', heightClass: 'h-7' },
  ];
}
