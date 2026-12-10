import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { EventService } from '../../../core/services/event.service';
import { RegistrationService } from '../../../core/services/registration.service';
import { SessionService } from '../../../core/services/session.service';
import { Event } from '../../../core/models/event.model';
import { Registration, RegistrationPayload } from '../../../core/models/registration.model';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
})
export class EventDetailComponent {
  private eventService = inject(EventService);
  private registrationService = inject(RegistrationService);
  session = inject(SessionService);

  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  event = signal<Event | null>(null);
  regjistrimet = signal<Registration[]>([]);
  gabimi = signal('');

  constructor() {
    this.eventService.getById(this.id).subscribe((e) => this.event.set(e));
    this.ngarko();
  }

   ngarko(): void {
    this.registrationService
      .getAll({ eventId: this.id })
      .subscribe((lista) => this.regjistrimet.set(lista.filter((r) => r.statusi !== 'anuluar')));
  }
  
  imja(): Registration | undefined {
    return this.regjistrimet().find((r) => r.userId === this.session.currentUser().id);
  }

  regjistrohu(): void {
    const payload = { eventId: this.id, userId: this.session.currentUser().id } as RegistrationPayload;
    this.gabimi.set('');
    this.registrationService.create(payload).subscribe({
      next: () => this.ngarko(),
      error: (err) => this.gabimi.set(err?.error?.message ?? err?.message ?? 'Regjistrimi dështoi.'),
    });
  }

  anulo(id: number): void {
    this.registrationService.delete(id).subscribe(() => this.ngarko());
  }
}