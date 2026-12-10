import { Injectable, computed, signal } from '@angular/core';

import { User, UserRole } from '../models/user.model';

/**
 * Gjendja e sesionit (pa autentikim të vërtetë ende).
 * "Pamja" ndërron mes studentit dhe organizatorit — secila ka një përdorues demo.
 * Kur të shtohet login-i, mjafton të ndryshohet vetëm ky service.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly demoUsers: Record<UserRole, User> = {
    student: { id: 1, emri: 'Arta', mbiemri: 'Krasniqi', email: 'arta.krasniqi@universum-ks.org', roli: 'student', fakulteti: 'Shkenca Kompjuterike' },
    organizator: { id: 2, emri: 'Eulina', mbiemri: 'Bakija', email: 'eulina.bakija@universum-ks.org', roli: 'organizator', fakulteti: 'Shkenca Kompjuterike' },
  };

  private readonly storageKey = 'unievents.role';

  /** Pamja ruhet në localStorage që të mos humbasë pas rifreskimit të faqes */
  readonly role = signal<UserRole>(
    localStorage.getItem(this.storageKey) === 'organizator' ? 'organizator' : 'student'
  );
  readonly currentUser = computed(() => this.demoUsers[this.role()]);
  readonly isOrganizer = computed(() => this.role() === 'organizator');
  readonly initials = computed(() => {
    const u = this.currentUser();
    return `${u.emri[0]}${u.mbiemri[0]}`.toUpperCase();
  });

  setRole(role: UserRole): void {
    this.role.set(role);
    localStorage.setItem(this.storageKey, role);
  }
}
