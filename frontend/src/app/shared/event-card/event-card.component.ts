import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TagModule } from 'primeng/tag';

import { Event } from '../../core/models/event.model';
import { categoryMeta } from '../../core/utils/category.util';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, TagModule],
  templateUrl: './event-card.component.html',
  styleUrl: './event-card.component.scss',
})
export class EventCardComponent {
  @Input({ required: true }) event!: Event;
  @Input() showAction = false;
  @Input() registered = false;
  @Input() busy = false;
  @Output() register = new EventEmitter<Event>();
  @Output() unregister = new EventEmitter<Event>();

  get meta() {
    return categoryMeta(this.event.kategoria);
  }

  get full(): boolean {
    return (this.event.regjistruar ?? 0) >= this.event.kapaciteti;
  }
}