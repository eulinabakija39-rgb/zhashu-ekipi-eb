import { Component, Input } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TagModule } from 'primeng/tag';

import { Event } from '../../core/models/event.model';
import { categoryMeta } from '../../core/utils/category.util';

/** Kartë e ripërdorshme për një event (vetëm shfaq të dhënat) */
@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, TagModule],
  templateUrl: './event-card.component.html',
  styleUrl: './event-card.component.scss',
})
export class EventCardComponent {
  @Input({ required: true }) event!: Event;

  get meta() {
    return categoryMeta(this.event.kategoria);
  }
}
