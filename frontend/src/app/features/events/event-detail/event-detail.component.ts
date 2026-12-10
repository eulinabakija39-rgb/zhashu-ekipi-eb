import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
})
export class EventDetailComponent {
  /** Merret nga URL (/:id) falë withComponentInputBinding() */
  @Input() id!: string;
}
