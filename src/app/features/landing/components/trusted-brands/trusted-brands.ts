import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

interface BrandLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  heightClass: string;
}

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-trusted-brands',
  styleUrl: './trusted-brands.css',
  templateUrl: './trusted-brands.html',
})
export class TrustedBrands {
  readonly brands: BrandLogo[] = [
    { name: 'United Bank for Africa', src: '/images/brands/uba.svg', width: 59, height: 27, heightClass: 'h-7' },
    { name: 'Zenith Bank', src: '/images/brands/zenith.svg', width: 28, height: 29, heightClass: 'h-7' },
    { name: 'Wema Bank', src: '/images/brands/wema.svg', width: 49, height: 49, heightClass: 'h-11' },
    { name: 'Ecobank', src: '/images/brands/ecobank.svg', width: 49, height: 49, heightClass: 'h-11' },
    { name: 'FirstBank', src: '/images/brands/firstbank.png', width: 742, height: 310, heightClass: 'h-9' },
    { name: 'Nigerian Railway Corporation', src: '/images/brands/nrc.png', width: 659, height: 240, heightClass: 'h-7' },
  ];
}
