import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section id="projects" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2 class="display text-4xl md:text-5xl">Projects</h2>
          <a href="https://github.com/daolvera" target="_blank" rel="noopener noreferrer" class="link-arrow text-sm">
            All on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (project of projects; track project.title) {
            <article class="card" [class.featured]="project.featured">
              @if (project.featured) {
                <span class="eyebrow mb-3" style="color: var(--accent)">Featured</span>
              }
              <h3 class="text-xl font-semibold tracking-tight">{{ project.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed" style="color: var(--ink-soft)">
                {{ project.description }}
              </p>

              <div class="mt-4 flex flex-wrap gap-1.5">
                @for (tech of project.technologies; track tech) {
                  <span class="tag">{{ tech }}</span>
                }
              </div>

              <div class="links">
                @for (link of project.links; track link.url) {
                  <a [href]="link.url" target="_blank" rel="noopener noreferrer" class="link-arrow text-sm">
                    {{ link.label }} <span aria-hidden="true">↗</span>
                  </a>
                } @empty {
                  <span class="text-sm" style="color: var(--ink-faint)">{{ project.note }}</span>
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
        background-color: var(--bg-raised);
        border: 1px solid var(--rule);
        transition: border-color 0.2s ease, transform 0.2s ease;
      }
      .card:hover {
        border-color: var(--ink-faint);
        transform: translateY(-2px);
      }
      .card.featured {
        border-top: 3px solid var(--accent);
      }
      .links {
        display: flex;
        flex-wrap: wrap;
        gap: 1.25rem;
        margin-top: auto;
        padding-top: 1.25rem;
      }
    `,
  ],
})
export class ProjectsComponent {
  projects = PROJECTS;
}
