
import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

interface Testimonial {
  company?: string;
  quote: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-testimonials',
  imports: [NgOptimizedImage],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  @ViewChild('testimonialTrack')
  private testimonialTrack?: ElementRef<HTMLDivElement>;

  readonly testimonials: Testimonial[] = [
    {
      company: 'Wager',
      quote:
        'GetSecurePay.ai helped us reduce cart abandonment by offering localized payment options. Integration was smooth, and payouts are now instant—no more delays!',
      image: '/images/testimonials-img1.png',
      imageAlt: 'Customer using a payment service',
    },
    {
      company: 'Unicoin',
      quote:
        'As a financial service provider, reliability is non-negotiable. GetSecurePay.ai’s fail-safe engine has been rock-solid in processing high volumes without hiccups.',
      image: '/images/testimonials-img2.jpg',
      imageAlt: 'Customer in a professional setting',
    },
    {
      quote:
        'Disbursing payments to hundreds of drivers used to be a headache. With GetSecurePay.ai, everything is automated and funds are settled instantly.',
      image: '/images/testimonials-img3.png',
      imageAlt: 'Customer representing a business using SecurePay',
    },
  ];

  scrollTestimonials(direction: -1 | 1): void {
    this.testimonialTrack?.nativeElement.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  }
}
