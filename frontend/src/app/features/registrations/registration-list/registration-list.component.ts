import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Registration, RegistrationsApiService } from '../registrations-api.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-registration-list',
  standalone: true,
  imports: [DatePipe],
  template: `
    <h1>Regjistrimet e mia</h1>
    <p class="lead">Eventet ku je regjistruar.</p>

    @if (loading()) {
      <p class="lead">Po ngarkohen regjistrimet…</p>
    } @else if (error()) {
      <div class="msg err">
        {{ error() }} <button class="btn alt" (click)="load()">Provo përsëri</button>
      </div>
    } @else if (items().length === 0) {
      <div class="empty">
        Nuk je regjistruar ende në asnjë event. Hap "Zbulo eventet" dhe zgjidh një.
      </div>
    } @else {
      <div class="grid">
        @for (r of items(); track r.id) {
          <article class="card">
            <span class="pill">{{ r.event?.kategoria }}</span>
            <div class="dt">{{ r.event?.data }} · {{ r.event?.ora }}</div>
            <h3>{{ r.event?.titulli }}</h3>
            <p class="meta">{{ r.event?.vendndodhja }}</p>
            <p class="meta">Regjistruar më {{ r.dataRegjistrimit | date: 'dd/MM/yyyy' }}</p>
            <button class="btn alt" [disabled]="busyId() === r.id" (click)="cancel(r)">
              {{ busyId() === r.id ? 'Po anulohet…' : 'Anulo regjistrimin' }}
            </button>
          </article>
        }
      </div>
    }
  `,
  styles: [`
    :host { display: block; }
    h1 { font-size: 2.2rem; letter-spacing: -.03em; margin: 0 0 6px; }
    .lead { color: #666b85; margin: 0 0 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 20px; }
    .card { background: #fff; border: 1px solid #e6e8f0; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 6px; }
    .card h3 { margin: 0; font-size: 1.15rem; }
    .pill { align-self: flex-start; background: #eceafc; color: #4f46c8; border-radius: 99px; padding: 3px 10px; font-size: .8rem; font-weight: 600; }
    .dt { color: #4f46c8; font-weight: 600; font-size: .85rem; }
    .meta { color: #666b85; margin: 0; font-size: .92rem; }
    .btn { margin-top: 10px; align-self: flex-start; background: #4f46c8; color: #fff; border: 0; border-radius: 10px; padding: 9px 16px; font-weight: 600; cursor: pointer; }
    .btn.alt { background: #fff; color: #14162b; border: 1px solid #e6e8f0; }
    .btn:disabled { opacity: .5; cursor: not-allowed; }
    .empty { border: 1px dashed #d5d8e6; border-radius: 16px; padding: 28px; text-align: center; color: #666b85; }
    .msg.err { background: #fdecea; color: #b42318; border-radius: 12px; padding: 14px 16px; }
  `],
})
export class RegistrationListComponent implements OnInit {
  private api = inject(RegistrationsApiService);
  private auth = inject(AuthService);

  items = signal<Registration[]>([]);
  loading = signal(true);
  error = signal('');
  busyId = signal<number | null>(null);

  private userId(): number | null {
    const a = this.auth as any;
    const u = a.currentUser ?? a.user ?? a.getUser;
    const v = typeof u === 'function' ? u.call(a) : u;
    return v?.id ?? null;
  }

  ngOnInit() {
    this.load();
  }

  load() {
    const id = this.userId();
    if (id === null) {
      this.error.set('Nuk u gjet përdoruesi i kyçur. Kyçu përsëri.');
      this.loading.set(false);
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.api.mine(id).subscribe({
      next: (list) => {
        this.items.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Regjistrimet nuk u ngarkuan.');
        this.loading.set(false);
      },
    });
  }

  cancel(r: Registration) {
    if (!confirm(`Të anulohet regjistrimi për "${r.event?.titulli}"?`)) return;
    this.busyId.set(r.id);
    this.api.cancel(r.id).subscribe({
      next: () => {
        this.items.update((list) => list.filter((x) => x.id !== r.id));
        this.busyId.set(null);
      },
      error: () => {
        this.error.set('Regjistrimi nuk u anulua. Provo përsëri.');
        this.busyId.set(null);
      },
    });
  }
}