import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

import { SessionService } from '../../core/services/session.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [BreadcrumbModule, AvatarModule, ButtonModule, TooltipModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  @Output() menuToggle = new EventEmitter<void>();

  session = inject(SessionService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private auth = inject(AuthService);

  breadcrumb: MenuItem[] = [];

  constructor() {
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.buildBreadcrumb());

    this.buildBreadcrumb();
  }

  private buildBreadcrumb(): void {
    let r = this.route.snapshot;
    const items: MenuItem[] = [{ label: 'Universiteti', routerLink: '/home' }];
    while (r) {
      const title = r.data?.['title'];
      if (title && items[items.length - 1].label !== title) items.push({ label: title });
      r = r.firstChild!;
    }
    this.breadcrumb = items;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}