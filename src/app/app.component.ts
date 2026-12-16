import { Component, OnInit, inject } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { IntroComponent } from './components/intro/intro.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { CommunityComponent } from './components/community/community.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { FooterComponent } from './components/footer/footer.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    IntroComponent,
    ProjectsComponent,
    ExperienceComponent,
    CommunityComponent,
    FooterComponent,
  ],
  template: `
    <app-header />
    <main>
      <app-intro />
      <app-projects />
      <app-experience />
      <app-community />
    </main>
    <app-footer />
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  private themeService = inject(ThemeService);

  ngOnInit(): void {
    // Initialize theme on app start
    document.documentElement.setAttribute(
      'data-theme',
      this.themeService.currentTheme()
    );
  }
}
