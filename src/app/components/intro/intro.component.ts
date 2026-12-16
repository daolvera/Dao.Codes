import { Component } from '@angular/core';
import { CERTIFICATIONS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-intro',
  standalone: true,
  template: `
    <section id="top" class="pt-32 pb-20 md:pt-40 md:pb-24">
      <div class="wrap">
        <div class="rise">
          <p class="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span class="dot"></span>
            <span>{{ profile.name }}</span>
            <span>/</span>
            <span>{{ profile.title }} at {{ profile.company }}</span>
            <span>/</span>
            <span>{{ profile.location }}</span>
          </p>

          <h1 class="display text-[2.9rem] sm:text-6xl lg:text-[5.5rem] max-w-5xl">
            I build things with <em class="accent">.NET, Angular</em> and AI.
          </h1>

          <p class="mt-8 max-w-2xl text-lg leading-relaxed" style="color: var(--ink-soft)">
            {{ profile.bio }}
          </p>

          <div class="mt-10 flex flex-wrap gap-3">
            <a href="#projects" class="btn btn-solid">
              See projects
              <span aria-hidden="true">↓</span>
            </a>
            <a [href]="profile.resumeUrl" download="Dan_Olvera_Resume.pdf" class="btn btn-ghost">
              Download resume
            </a>
          </div>

          <ul class="mt-10 flex flex-wrap gap-2" aria-label="Certifications">
            @for (cert of certs; track cert.code) {
              <li class="cert">
                <span class="font-mono text-[0.7rem]" style="color: var(--accent)">{{ cert.code }}</span>
                {{ cert.name }}
              </li>
            }
          </ul>
        </div>

      </div>
    </section>
  `,
  styles: [
    `
      .accent {
        color: var(--accent);
      }
      .dot {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 999px;
        background-color: var(--accent);
        box-shadow: 0 0 0 4px var(--accent-soft);
      }
      .cert {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.4rem 0.8rem;
        border-radius: 999px;
        background-color: var(--bg-raised);
        border: 1px solid var(--rule);
        font-size: 0.85rem;
      }
    `,
  ],
})
export class IntroComponent {
  profile = PROFILE;
  certs = CERTIFICATIONS;
}
