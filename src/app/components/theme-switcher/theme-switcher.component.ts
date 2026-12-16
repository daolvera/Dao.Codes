import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="themeService.toggleTheme()"
      class="toggle"
      [attr.aria-label]="
        themeService.isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'
      "
      [title]="
        themeService.isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'
      "
    >
      @if (themeService.isDarkMode()) {
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      } @else {
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      }
    </button>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .toggle {
        display: grid;
        place-items: center;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 999px;
        border: 1px solid var(--rule);
        color: var(--ink);
        cursor: pointer;
        transition: border-color 0.15s ease;
      }
      .toggle:hover {
        border-color: var(--ink);
      }
    `,
  ],
})
export class ThemeSwitcherComponent {
  themeService = inject(ThemeService);
}
