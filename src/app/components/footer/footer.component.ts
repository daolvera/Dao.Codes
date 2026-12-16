import { Component } from '@angular/core';
import { PROFILE, SOCIAL_LINKS } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer id="contact" class="section pb-10">
      <div class="wrap">
        <p class="eyebrow mb-5">Contact</p>
        <h2 class="display text-5xl md:text-7xl max-w-4xl">
          Have something that needs to ship?
          <a [href]="'mailto:' + profile.email" class="mail">Let's talk.</a>
        </h2>

        <div class="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-px links">
          @for (link of socials; track link.name) {
            <a [href]="link.url" target="_blank" rel="noopener noreferrer" class="social">
              <span class="font-medium">{{ link.name }}</span>
              <span class="font-mono text-xs" style="color: var(--ink-faint)">{{ link.handle }}</span>
            </a>
          }
        </div>

        <div class="mt-12 flex flex-wrap justify-between gap-3 text-xs font-mono" style="color: var(--ink-faint)">
          <span>© {{ year }} {{ profile.name }} · dao.codes</span>
          <span>Built with Angular & Tailwind, hosted on Azure Static Web Apps</span>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .mail {
        color: var(--accent);
        font-style: italic;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 0.15em;
      }
      .links {
        background-color: var(--rule);
        border: 1px solid var(--rule);
        border-radius: 1rem;
        overflow: hidden;
      }
      .social {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 1.25rem 1.5rem;
        background-color: var(--bg);
        transition: background-color 0.2s ease;
      }
      .social:hover {
        background-color: var(--bg-raised);
      }
    `,
  ],
})
export class FooterComponent {
  profile = PROFILE;
  socials = SOCIAL_LINKS;
  year = new Date().getFullYear();
}
