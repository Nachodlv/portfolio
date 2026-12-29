import {Location} from '@angular/common';
import {Component, inject, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {TabsModule} from 'ngx-bootstrap/tabs';
import {filter} from 'rxjs';
import {AboutMeComponent} from './about-me/about-me.component';

@Component({
  selector: 'app-sections',
  imports: [AboutMeComponent, RouterOutlet, TabsModule],
  templateUrl: './sections.component.html',
  styleUrl: './sections.component.scss',
})
export class SectionsComponent {

  private readonly router = inject(Router);
  private readonly location = inject(Location);

  protected readonly tabs = [
    { heading: 'Professional Projects', url: 'professional-projects' },
    { heading: 'Talks', url: 'talks' },
    { heading: 'Personal Projects', url: 'personal-projects' },
    { heading: 'All Projects', url: 'all-projects' },
  ];

  protected readonly activeUrl = signal(this.getUrlOfCurrentTab());

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => this.activeUrl.set(this.getUrlOfCurrentTab()));
  }

  protected onSelect(url: string): void {
    // The tab matching the address is selected before the router's first navigation ends, so the browser's address is
    // checked instead of the router's. Otherwise, a link to a project would be replaced by a link to its tab.
    if (!this.location.path().includes(url)) {
      this.router.navigate([`/${url}`]);
    }
  }

  private getUrlOfCurrentTab(): string {
    const path = this.location.path();
    return (this.tabs.find(tab => path.includes(tab.url)) ?? this.tabs[0]).url;
  }
}
