import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { EventItem, Participant, Registration, RegistrationsApiService } from '../registrations/registrations-api.service';

@Component({
  selector: 'app-participants',
  standalone: true,
  imports: [DatePipe, RouterLink],
  template: `
    <h1>Pjesëmarrësit</h1>
    <p class="lead">Zgjidh një event për të parë kush është regjistruar.</p>

    <div class="tools">
      <label>
        Eventi
        <select (change)="select($any($event.target).value)">
          @for (e of events(); track e.id) {
            <option [value]="e.id" [selected]="e.id === selectedId()">{{ e.titulli }}</option>
          }
        </select>
      </label>
      <label>
        Kërko
        <input type="search" placeholder="Emër ose email" (input)="query.set($any($event.target).value)" />
      </label>
      @if (current(); as ev) {
        <div class="count" [class.full]="rows().length >= ev.kapaciteti">
          {{ rows().length }} / {{ ev.kapaciteti }} vende
        </div>
      }
    </div>

    <div class="tools">
      <label>
        Shto pjesëmarrës
        <select #zgjedhja>
          <option value="">Zgjidh studentin</option>
          @for (s of students(); track s.id) {
            <option [value]="s.id">{{ s.emri }} {{ s.mbiemri }}</option>
          }
        </select>
      </label>
      <button class="add" (click)="add(zgjedhja.value)">Shto</button>
    </div>
    @if (addError()) { <div class="msg err">{{ addError() }}</div> }

    @if (loading()) {
      <p class="lead">Po ngarkohen pjesëmarrësit…</p>
    } @else if (error()) {
      <div class="msg err">{{ error() }}</div>
    } @else if (events().length === 0) {
      <div class="empty">Nuk ka evente ende. Krijo një te "Menaxho eventet".</div>
    } @else if (filtered().length === 0) {
      <div class="empty">
        {{ query() ? 'Asnjë pjesëmarrës nuk përputhet me kërkimin.' : 'Ky event nuk ka regjistrime ende.' }}
      </div>
    } @else {
      <div class="tw">
        <table>
          <thead>
            <tr><th>Emri</th><th>Email</th><th>Regjistruar më</th><th>Veprime</th></tr>
          </thead>
          <tbody>
            @for (r of filtered(); track r.id) {
              <tr>
                <td>{{ r.user?.emri }} {{ r.user?.mbiemri }}</td>
                <td>{{ r.user?.email }}</td>
                <td>{{ r.dataRegjistrimit | date: 'dd/MM/yyyy HH:mm' }}</td>
                <td class="actions">
                  <a class="view" [routerLink]="['/users', r.userId]">Shiko</a>
                  <button class="del" (click)="remove(r)">Hiq</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
  styles: [`
    :host { display: block; }
    h1 { font-size: 2.2rem; letter-spacing: -.03em; margin: 0 0 6px; }
    .lead { color: #666b85; margin: 0 0 24px; }
    .tools { display: flex; gap: 14px; flex-wrap: wrap; align-items: end; margin-bottom: 20px; }
    .tools label { display: flex; flex-direction: column; gap: 4px; font-size: .85rem; font-weight: 500; color: #666b85; }
    .tools select, .tools input { border: 1px solid #e6e8f0; background: #fff; border-radius: 10px; padding: 10px 12px; min-width: 220px; font: inherit; color: #14162b; }
    .count { margin-left: auto; background: #eceafc; color: #4f46c8; font-weight: 600; border-radius: 99px; padding: 8px 14px; }
    .count.full { background: #fdecea; color: #b42318; }
    .tw { overflow-x: auto; background: #fff; border: 1px solid #e6e8f0; border-radius: 16px; }
    table { border-collapse: collapse; width: 100%; min-width: 520px; }
    th, td { text-align: left; padding: 14px 16px; border-bottom: 1px solid #e6e8f0; }
    th { color: #666b85; font-size: .85rem; font-weight: 600; }
    tr:last-child td { border-bottom: 0; }
    .actions { white-space: nowrap; }
    .add { background: #4f46a8; color: #fff; border: 0; border-radius: 10px; padding: 11px 20px; cursor: pointer; }
    .view { display: inline-block; border: 1px solid #4f46a8; border-radius: 8px; padding: 6px 14px; margin-right: 8px; color: #4f46a8; text-decoration: none; }
    .del { background: #c0392b; color: #fff; border: 0; border-radius: 8px; padding: 6px 14px; cursor: pointer; }
    .empty { border: 1px dashed #d5d8e6; border-radius: 16px; padding: 28px; text-align: center; color: #666b85; }
    .msg.err { background: #fdecea; color: #b42318; border-radius: 12px; padding: 14px 16px; margin-bottom: 20px; }
  `],
})
export class ParticipantsComponent implements OnInit {
  private api = inject(RegistrationsApiService);
  private http = inject(HttpClient);

  events = signal<EventItem[]>([]);
  selectedId = signal<number | null>(null);
  rows = signal<Registration[]>([]);
  students = signal<Participant[]>([]);
  query = signal('');
  loading = signal(true);
  error = signal('');
  addError = signal('');

  current = computed(() => this.events().find((e) => e.id === this.selectedId()) ?? null);

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.rows();
    return this.rows().filter((r) =>
      `${r.user?.emri ?? ''} ${r.user?.mbiemri ?? ''} ${r.user?.email ?? ''}`.toLowerCase().includes(q)
    );
  });

  ngOnInit() {
    this.http.get<Participant[]>('/api/users?roli=student').subscribe({
      next: (list) => this.students.set(list),
      error: () => this.addError.set('Studentët nuk u ngarkuan.'),
    });

    this.api.events().subscribe({
      next: (list) => {
        this.events.set(list);
        if (list.length) this.select(list[0].id);
        else this.loading.set(false);
      },
      error: () => {
        this.error.set('Eventet nuk u ngarkuan.');
        this.loading.set(false);
      },
    });
  }

  select(id: number | string) {
    const n = Number(id);
    this.selectedId.set(n);
    this.loading.set(true);
    this.error.set('');
    this.addError.set('');
    this.api.forEvent(n).subscribe({
      next: (list) => {
        this.rows.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Pjesëmarrësit nuk u ngarkuan.');
        this.loading.set(false);
      },
    });
  }

  add(value: string) {
    const eventId = this.selectedId();
    if (!value || !eventId) return;
    this.addError.set('');
    this.api.register(eventId, Number(value)).subscribe({
      next: () => this.select(eventId),
      error: (e) => this.addError.set(e.error?.message ?? 'Pjesëmarrësi nuk u shtua.'),
    });
  }

  remove(r: Registration) {
    if (!confirm(`Të hiqet ${r.user?.emri} ${r.user?.mbiemri} nga ky event?`)) return;
    this.api.cancel(r.id).subscribe({
      next: () => this.rows.update((l) => l.filter((x) => x.id !== r.id)),
      error: () => this.error.set('Pjesëmarrësi nuk u hoq. Provo përsëri.'),
    });
  }
}