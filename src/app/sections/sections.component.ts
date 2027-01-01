import {Location} from '@angular/common';
import {Component, inject, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {TabsModule} from 'ngx-bootstrap/tabs';
import {filter} from 'rxjs';
import {getTabOfPath, projectTabs} from '../models/project-tab';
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

  protected readonly tabs = projectTabs;

  protected readonly activeUrl = signal(this.getUrlOfCurrentTab());

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => this.activeUrl.set(this.getUrlOfCurrentTab()));
  }

  protected onSelect(url: string): void {
    // The tab matching the address is also selected when the page loads. Navigating then would replace a project's
    // address with its tab's.
    if (url !== this.getUrlOfCurrentTab()) {
      this.router.navigate([`/${url}`]);
    }
  }

  private getUrlOfCurrentTab(): string {
    return getTabOfPath(this.location.path()).url;
  }
}
