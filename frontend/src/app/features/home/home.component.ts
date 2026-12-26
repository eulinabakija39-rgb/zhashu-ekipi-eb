import { Component, OnInit, inject, signal } from '@angular/core';
import { MessageService } from 'primeng/api';

import { Event } from '../../core/models/event.model';
import { EventService } from '../../core/services/event.service';
import { SessionService } from '../../core/services/session.service';
import { AuthService } from '../../core/auth.service';
import { RegistrationsApiService } from '../registrations/registrations-api.service';
import { EventCardComponent } from '../../shared/event-card/event-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private eventService = inject(EventService);
  private regApi = inject(RegistrationsApiService);
  private auth = inject(AuthService);
  private messages = inject(MessageService);
  session = inject(SessionService);

  events = signal<Event[]>([]);
  myRegs = signal<Map<number, number>>(new Map());
  busyId = signal<number | null>(null);

  ngOnInit(): void {
    this.load();
  }

  canRegister(): boolean {
    return this.auth.currentUser()?.roli?.toLowerCase() !== 'organizator';
  }

  isRegistered(e: Event): boolean {
    return this.myRegs().has(e.id);
  }

  load(): void {
    this.eventService.getAll().subscribe((events) => {
      const tani = new Date();
      this.events.set(
        events.filter((e) => new Date(`${e.data.slice(0, 10)}T${e.ora}`) >= tani),
      );
    });

    const userId = this.auth.currentUser()?.id;
    if (userId === undefined) return;
    this.regApi.mine(userId).subscribe((list) => {
      this.myRegs.set(new Map(list.map((r) => [r.eventId, r.id])));
    });
  }

  register(e: Event): void {
    this.busyId.set(e.id);
    this.regApi.register(e.id).subscribe({
      next: () => {
        this.busyId.set(null);
        this.messages.add({ severity: 'success', summary: 'U regjistrove', detail: e.titulli });
        this.load();
      },
      error: () => this.busyId.set(null),
    });
  }

  unregister(e: Event): void {
    const regId = this.myRegs().get(e.id);
    if (regId === undefined) return;
    this.busyId.set(e.id);
    this.regApi.cancel(regId).subscribe({
      next: () => {
        this.busyId.set(null);
        this.messages.add({ severity: 'info', summary: 'Regjistrimi u anulua', detail: e.titulli });
        this.load();
      },
      error: () => this.busyId.set(null),
    });
  }
}