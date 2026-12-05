
import { isPlatformBrowser, NgClass, NgOptimizedImage } from '@angular/common';
import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
} from '@angular/core';

@Component({
  imports: [NgClass, NgOptimizedImage],
  selector: 'app-business-results',
  templateUrl: './business-results.html',
})
export class BusinessResults implements AfterViewInit, OnDestroy {
  readonly customersCount = signal(0);
  readonly processedCount = signal(0);
  readonly activityIndex = signal(0);
  readonly activityLocations = [
    'Lagos, Nigeria',
    'Ibadan, Nigeria',
    'Abuja, Nigeria',
  ];
  readonly activityLocation = computed(
    () => this.activityLocations[this.activityIndex()],
  );

  private readonly customersTarget = 12_541;
  private readonly processedTarget = 300_450_999;
  private readonly animationDuration = 2500;
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;
  private animationFrameId?: number;
  private activityIntervalId?: number;
  private hasStarted = false;
  private prefersReducedMotion = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!('IntersectionObserver' in window)) {
      this.startAnimations();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          this.startAnimations();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    this.observer.observe(this.host.nativeElement);
  }

  private startAnimations(): void {
    if (this.hasStarted) {
      return;
    }

    this.hasStarted = true;

    if (this.prefersReducedMotion) {
      this.setFinalValues();
      return;
    }

    this.animateCounters();
    this.activityIntervalId = window.setInterval(() => {
      this.activityIndex.update(
        (index) => (index + 1) % this.activityLocations.length,
      );
    }, 3200);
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

    if (this.activityIntervalId !== undefined) {
      window.clearInterval(this.activityIntervalId);
    }
  }
}
