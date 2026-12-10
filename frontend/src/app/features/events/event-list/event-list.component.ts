import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EventService } from '../../../core/services/event.service';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.scss',
})
export class EventListComponent {
  private eventService = inject(EventService);

  eventet = signal<Event[]>([]);

  constructor() {
    this.ngarko();
  }

  ngarko(): void {
    this.eventService.getAll().subscribe((lista) => this.eventet.set(lista));
  }

  fshij(event: Event): void {
    if (!confirm(`A je e sigurt që don me fshi "${event.titulli}"?`)) return;
    this.eventService.delete(event.id).subscribe(() => this.ngarko());
  }
}