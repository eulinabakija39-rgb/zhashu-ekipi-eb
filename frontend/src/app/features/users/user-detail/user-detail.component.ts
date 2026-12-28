import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Participant, Registration, RegistrationsApiService } from '../../registrations/registrations-api.service';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent implements OnInit {
  /** Merret nga URL (/:id) falë withComponentInputBinding() */
  @Input() id!: string;

  private http = inject(HttpClient);
  private api = inject(RegistrationsApiService);

  user = signal<Participant | null>(null);
  regs = signal<Registration[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.http.get<Participant>(`/api/users/${this.id}`).subscribe({
      next: (u) => this.user.set(u),
      error: () => this.error.set('Profili nuk u ngarkua.'),
    });
    this.api.mine(Number(this.id)).subscribe({
      next: (list) => this.regs.set(list),
      error: () => this.error.set('Eventet nuk u ngarkuan.'),
    });
  }
}