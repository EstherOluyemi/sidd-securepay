
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { CookieConsent } from './shared/components/cookie-consent/cookie-consent';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, CookieConsent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly isRouteActive = signal(false);

  onRouteActivate(): void {
    this.isRouteActive.set(true);
  }

  onRouteDeactivate(): void {
    this.isRouteActive.set(false);
  }
}
