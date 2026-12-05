import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-cookie-consent',
  templateUrl: './cookie-consent.html',
})
export class CookieConsent {
  readonly isOpen = signal(true);

  constructor() {
    if (typeof localStorage !== 'undefined') {
      this.isOpen.set(
        localStorage.getItem('securepay-cookie-consent') === null
      );
    }
  }

  accept(): void {
    this.saveChoice('accepted');
  }

  reject(): void {
    this.saveChoice('rejected');
  }

  openSettings(): void {
    this.isOpen.set(true);
  }

  private saveChoice(choice: string): void {
    localStorage.setItem('securepay-cookie-consent', choice);
    this.isOpen.set(false);
  }
}
