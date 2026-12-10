import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-registration-detail',
  standalone: true,
  imports: [],
  templateUrl: './registration-detail.component.html',
  styleUrl: './registration-detail.component.scss',
})
export class RegistrationDetailComponent {
  /** Merret nga URL (/:id) falë withComponentInputBinding() */
  @Input() id!: string;
}
