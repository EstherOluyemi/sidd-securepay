import { NgOptimizedImage } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild,
  signal,
} from '@angular/core';

interface Testimonial {
  company: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoHeightClass: string;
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
export class Testimonials implements AfterViewInit {
  @ViewChild('testimonialTrack')
  private testimonialTrack?: ElementRef<HTMLDivElement>;

  readonly missingImages = signal<ReadonlySet<string>>(new Set());
  readonly canScrollPrev = signal(false);
  readonly canScrollNext = signal(true);

  readonly testimonials: Testimonial[] = [
    {
      company: 'Wager',
      logo: '/images/testimonials/wager.svg',
      logoWidth: 98,
      logoHeight: 28,
      logoHeightClass: 'h-7',
      quote:
        'GetSecurePay.ai helped us reduce cart abandonment by offering localized payment options. Integration was smooth, and payouts are now instant—no more delays!',
      image: '/images/testimonials-img1.png',
      imageAlt: 'Business owner reviewing seamless checkout on a phone',
    },
    {
      company: 'Unicoin',
      logo: '/images/testimonials/unicoin.svg',
      logoWidth: 115,
      logoHeight: 24,
      logoHeightClass: 'h-6',
      quote:
        'As a financial service provider, reliability is non-negotiable. GetSecurePay.ai’s fail-safe engine has been rock-solid in processing high volumes without hiccups.',
      image: '/images/testimonials-img2.jpg',
      imageAlt: 'Financial service workspace running SecurePay',
    },
    {
      company: 'Orbit',
      logo: '/images/testimonials/orbit.svg',
      logoWidth: 88,
      logoHeight: 24,
      logoHeightClass: 'h-6',
      quote:
        'Disbursing payments to hundreds of drivers used to be a headache. With GetSecurePay.ai, everything is automated and funds are settled instantly.',
      image: '/images/testimonials-img3.png',
      imageAlt: 'Logistics operations team using automated disbursements',
    },
  ];

  ngAfterViewInit(): void {
    this.updateScrollButtons();
  }

  onImageError(src: string): void {
    this.missingImages.update((current) => {
      const next = new Set(current);
      next.add(src);
      return next;
    });
  }

  onTrackScroll(): void {
    this.updateScrollButtons();
  }

  scrollTestimonials(direction: -1 | 1): void {
    const track = this.testimonialTrack?.nativeElement;
    if (!track) {
      return;
    }

    const step = Math.max(track.clientWidth * 0.65, 320);
    track.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  }

  private updateScrollButtons(): void {
    const track = this.testimonialTrack?.nativeElement;
    if (!track) {
      return;
    }

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    this.canScrollPrev.set(track.scrollLeft > 8);
    this.canScrollNext.set(maxScrollLeft <= 0 || track.scrollLeft < maxScrollLeft - 8);
  }
}
