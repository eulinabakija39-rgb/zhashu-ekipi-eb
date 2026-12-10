import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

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

  // 0 do të thotë event i ri
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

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

  constructor() {
    if (this.id) {
      this.eventService.getById(this.id).subscribe((e) => this.form.patchValue(e));
    }
  }

  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const vlerat = this.form.getRawValue();
    // organizatorId: 2 është i përkohshëm
    const kerkesa = this.id
      ? this.eventService.update(this.id, vlerat as Partial<EventPayload>)
      : this.eventService.create({ ...vlerat, organizatorId: 2 } as EventPayload);

    kerkesa.subscribe({
      next: () => this.router.navigate(['/events']),
      error: (err) => (this.gabimi = err?.error?.message ?? err?.message ?? 'Eventi nuk u ruajt.'),
    });
  }
}