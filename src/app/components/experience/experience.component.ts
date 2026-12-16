import { Component } from '@angular/core';
import { EXPERIENCE, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  template: `
    <section id="experience" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2 class="display text-4xl md:text-5xl">Experience</h2>
          <a [href]="profile.resumeUrl" target="_blank" rel="noopener" class="link-arrow text-sm">
            Resume (PDF) <span aria-hidden="true">↗</span>
          </a>
        </div>

        <ol class="roles">
          @for (role of roles; track role.company) {
            <li class="role">
              <span class="font-mono text-xs" style="color: var(--ink-faint)">{{ role.period }}</span>
              <div>
                <h3 class="font-semibold">{{ role.company }}</h3>
                <p class="text-sm" style="color: var(--accent)">{{ role.title }}</p>
              </div>
              <p class="text-sm" style="color: var(--ink-soft)">{{ role.blurb }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: [
    `
      .roles {
        border-top: 1px solid var(--ink);
      }
      .role {
        display: grid;
        gap: 0.35rem;
        padding: 1.25rem 0;
        border-bottom: 1px solid var(--rule);
      }
      @media (min-width: 768px) {
        .role {
          grid-template-columns: 8rem 1fr 1fr;
          align-items: baseline;
          gap: 2rem;
        }
      }
    `,
  ],
})
export class ExperienceComponent {
  profile = PROFILE;
  roles = EXPERIENCE;
}
