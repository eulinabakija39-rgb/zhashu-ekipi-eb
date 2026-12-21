import { Injectable, computed, inject } from '@angular/core';
import { AuthService } from '../auth.service';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private auth = inject(AuthService);

  readonly role = computed<'organizator' | 'student'>(() =>
    this.auth.currentUser()?.roli?.toLowerCase() === 'organizator' ? 'organizator' : 'student',
  );

  readonly currentUser = computed(() => {
    const u = this.auth.currentUser();
    return {
      ...u,
      id: u?.id ?? 0,
      emri: u?.emri ?? '',
      mbiemri: u?.mbiemri ?? '',
      email: u?.email ?? '',
      roli: this.role(),
    };
  });

  readonly isOrganizer = computed(() => this.role() === 'organizator');

  readonly initials = computed(() => {
    const u = this.currentUser();
    return `${u.emri.charAt(0)}${u.mbiemri.charAt(0)}`.toUpperCase();
  });
}