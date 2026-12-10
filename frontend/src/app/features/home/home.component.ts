import { Component, OnInit, inject, signal } from '@angular/core';

import { Event } from '../../core/models/event.model';
import { EventService } from '../../core/services/event.service';
import { SessionService } from '../../core/services/session.service';
import { EventCardComponent } from '../../shared/event-card/event-card.component';

/** Faqja "Zbulo eventet" — shfaq eventet që vijnë nga backend-i (mock data) */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private eventService = inject(EventService);
  session = inject(SessionService);

  events = signal<Event[]>([]);

  ngOnInit(): void {
    this.eventService.getAll().subscribe((events) => this.events.set(events));
  }
}
