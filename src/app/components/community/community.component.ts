import { Component } from '@angular/core';
import { PRESS, TALKS, USER_GROUP_URL } from '../../data/portfolio.data';

@Component({
  selector: 'app-community',
  standalone: true,
  template: `
    <section id="talks" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2 class="display text-4xl md:text-5xl">Talks</h2>
          <a [href]="userGroupUrl" target="_blank" rel="noopener noreferrer" class="link-arrow text-sm">
            Spokane .NET User Group <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <article class="card feature">
            <p class="eyebrow">{{ press.venue }} · {{ press.date }}</p>
            <h3 class="display text-2xl mt-3">{{ press.title }}</h3>
            <div class="links">
              @for (link of press.links; track link.url) {
                <a [href]="link.url" target="_blank" rel="noopener noreferrer" class="text-sm font-medium underline underline-offset-4">
                  {{ link.label }} ↗
                </a>
              }
            </div>
          </article>

          @for (talk of talks; track talk.title) {
            <article class="card">
              <p class="eyebrow">{{ talk.venue }} · {{ talk.date }}</p>
              <h3 class="text-lg font-semibold tracking-tight mt-3">{{ talk.title }}</h3>
              <div class="links">
                @for (link of talk.links; track link.url) {
                  <a [href]="link.url" target="_blank" rel="noopener noreferrer" class="link-arrow text-sm">
                    {{ link.label }} <span aria-hidden="true">↗</span>
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .card {
        display: flex;
        flex-direction: column;
        padding: 1.5rem;
        border-radius: 1rem;
        border: 1px solid var(--rule);
        background-color: var(--bg-raised);
        transition: border-color 0.2s ease, transform 0.2s ease;
      }
      .card:hover {
        border-color: var(--ink-faint);
        transform: translateY(-2px);
      }
      .links {
        display: flex;
        flex-wrap: wrap;
        gap: 1.25rem;
        margin-top: auto;
        padding-top: 1.25rem;
      }
      .feature {
        background-color: var(--accent);
        border-color: var(--accent);
        color: var(--on-accent);
      }
      .feature .eyebrow {
        color: inherit;
        opacity: 0.8;
      }
    `,
  ],
})
export class CommunityComponent {
  talks = TALKS;
  press = PRESS;
  userGroupUrl = USER_GROUP_URL;
}
