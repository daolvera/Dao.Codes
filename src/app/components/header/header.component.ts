import { Component, HostListener, signal } from '@angular/core';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ThemeSwitcherComponent],
  template: `
    <header class="bar" [class.scrolled]="scrolled()">
      <div class="wrap flex items-center justify-between h-16">
        <a href="#top" class="font-mono text-sm font-medium tracking-tight">
          dao<span style="color: var(--accent)">.</span>codes
        </a>

        <nav class="hidden md:flex items-center gap-7 text-sm">
          <a href="#projects" class="nav">Projects</a>
          <a href="#experience" class="nav">Experience</a>
          <a href="#talks" class="nav">Talks</a>
        </nav>

        <div class="flex items-center gap-2">
          <a
            [href]="profile.resumeUrl"
            target="_blank"
            rel="noopener"
            class="btn btn-ghost !py-1.5 !px-3.5 text-sm"
            >Resume</a
          >
          <app-theme-switcher />
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      .bar {
        position: fixed;
        inset: 0 0 auto 0;
        z-index: 50;
        border-bottom: 1px solid transparent;
        transition: background-color 0.2s ease, border-color 0.2s ease;
      }
      .bar.scrolled {
        background-color: color-mix(in srgb, var(--bg) 85%, transparent);
        backdrop-filter: blur(10px);
        border-color: var(--rule);
      }
      .nav {
        color: var(--ink-soft);
        transition: color 0.15s ease;
      }
      .nav:hover {
        color: var(--ink);
      }
    `,
  ],
})
export class HeaderComponent {
  profile = PROFILE;
  scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }
}
