import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  signal,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

interface ActivityNotice {
  city: string;
  positionClass: string;
  delayClass: string;
}

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-business-results',
  styleUrl: './business-results.css',
  templateUrl: './business-results.html',
})
export class BusinessResults implements AfterViewInit, OnDestroy {
  readonly customersCount = signal(0);
  readonly processedCount = signal(0);

  readonly activityItems: ActivityNotice[] = [
    {
      city: 'Lagos, Nigeria',
      positionClass: 'sm:right-12 sm:bottom-32',
      delayClass: 'activity-float-1',
    },
    {
      city: 'Ibadan, Nigeria',
      positionClass: 'sm:right-2 sm:bottom-20',
      delayClass: 'activity-float-2',
    },
    {
      city: 'Abuja, Nigeria',
      positionClass: 'sm:right-10 sm:bottom-8',
      delayClass: 'activity-float-3',
    },
  ];

  private readonly customersTarget = 102_541;
  private readonly processedTarget = 300_450_999;

  private readonly animationDuration = 2500;

  private observer?: IntersectionObserver;
  private animationFrameId?: number;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      this.setFinalValues();
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.animateCounters();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          this.animateCounters();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    this.observer.observe(this.host.nativeElement);
  }

  private animateCounters(): void {
    const startTime = performance.now();

    const update = (currentTime: number): void => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / this.animationDuration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      this.customersCount.set(
        Math.round(this.customersTarget * easedProgress),
      );

      this.processedCount.set(
        Math.round(this.processedTarget * easedProgress),
      );

      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(update);
      }
    };

    this.animationFrameId = requestAnimationFrame(update);
  }

  private setFinalValues(): void {
    this.customersCount.set(this.customersTarget);
    this.processedCount.set(this.processedTarget);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();

    if (this.animationFrameId !== undefined) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
