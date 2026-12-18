import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { DropdownModule } from 'primeng/dropdown';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

import { SessionService } from '../../core/services/session.service';
import { UserRole } from '../../core/models/user.model';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [FormsModule, BreadcrumbModule, DropdownModule, AvatarModule, ButtonModule, TooltipModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  @Output() menuToggle = new EventEmitter<void>();

  session = inject(SessionService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private auth = inject(AuthService);

  roleOptions: { label: string; value: UserRole }[] = [
    { label: 'Pamja: Studenti', value: 'student' },
    { label: 'Pamja: Organizatori', value: 'organizator' },
  ];

  breadcrumb: MenuItem[] = [];

  constructor() {
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.buildBreadcrumb());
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

  onRoleChange(role: UserRole): void {
    this.session.setRole(role);
    this.router.navigate([role === 'organizator' ? '/events' : '/home']);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}