import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { EventService } from '../../../core/services/event.service';
import { EventPayload } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.scss',
})
export class EventFormComponent {
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private router = inject(Router);

  kategorite = ['Konferencë', 'Workshop', 'Studentore', 'Sportive', 'Kulturore'];
  gabimi = '';

  form = this.fb.nonNullable.group({
    titulli: ['', Validators.required],
    pershkrimi: ['', Validators.required],
    kategoria: ['Workshop', Validators.required],
    data: ['', Validators.required],
    ora: ['', Validators.required],
    vendndodhja: ['', Validators.required],
    kapaciteti: [30, [Validators.required, Validators.min(1)]],
  });

  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // organizatorId: 2 është i përkohshëm
    const event = { ...this.form.getRawValue(), organizatorId: 2 } as EventPayload;

    this.eventService.create(event).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => (this.gabimi = err?.error?.message ?? err?.message ?? 'Eventi nuk u ruajt.'),
    });
  }
}