import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RegistrationService } from '../../../core/services/registration.service';
import { SessionService } from '../../../core/services/session.service';
import { NotificationService, Njoftim } from '../../../core/services/notification.service';
import { Registration } from '../../../core/models/registration.model';

@Component({
  selector: 'app-registration-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './registration-list.component.html',
  styleUrl: './registration-list.component.scss',
})
export class RegistrationListComponent {
  private registrationService = inject(RegistrationService);
  private session = inject(SessionService);
  private notificationService = inject(NotificationService);

  regjistrimet = signal<Registration[]>([]);
  njoftimet = signal<Njoftim[]>([]);

  constructor() {
    this.ngarko();
    this.notificationService
      .getByUser(this.session.currentUser().id)
      .subscribe((lista) => this.njoftimet.set(lista));
  }

  ngarko(): void {
    this.registrationService
      .getAll({ userId: this.session.currentUser().id })
      .subscribe((lista) => this.regjistrimet.set(lista.filter((r) => r.statusi !== 'anuluar')));
  }

  anulo(id: number): void {
    this.registrationService.delete(id).subscribe(() => this.ngarko());
  }
}